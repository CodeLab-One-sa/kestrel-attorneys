"""Vercel REST helper for static sites (the Vercel CLI fails through the session proxy).

Token: export VERCEL_TOKEN=... (from the CodeLab One project instructions; never commit it).
Team defaults to the CodeLab One team; override with VERCEL_TEAM.

Commands:
  vercel.py create <name>
      Create a Next.js project. The name is the business name only (no "concept"),
      which gives https://<name>.vercel.app. Prints the project id.
  vercel.py upload <folder> <projectId> <name>
      Deploy a local folder by file upload (remote build). Use before the GitHub
      repo exists. Skips node_modules, .next, .git, .vercel, .env files.
  vercel.py link <projectId> <owner/repo>
      Connect the project to GitHub (production branch main). Prints repoId.
      After this, every push to main auto-deploys.
  vercel.py gitdeploy <projectId> <name> <repoId>
      Trigger a production deploy of main from GitHub (first deploy after link,
      or any time auto-deploy did not fire).
  vercel.py wait <projectId> [sha] [alias]
      Wait for the production deployment of a commit (default: local HEAD) to be
      READY, and check the alias list contains the expected domain.
"""
import hashlib, json, os, re, subprocess, sys, time, urllib.error, urllib.request

TOKEN = os.environ.get("VERCEL_TOKEN") or sys.exit("export VERCEL_TOKEN first")
TEAM = os.environ.get("VERCEL_TEAM", "team_MGVaomkdtFQAWxP5J0ScwMkJ")


def api(method, path, body=None, headers=None, raw=False):
    h = {"Authorization": f"Bearer {TOKEN}"}
    h.update(headers or {})
    data = body if raw else (json.dumps(body).encode() if body is not None else None)
    if not raw and body is not None:
        h["Content-Type"] = "application/json"
    url = f"https://api.vercel.com{path}{'&' if '?' in path else '?'}teamId={TEAM}"
    txt = ""
    for attempt in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, data=data, method=method, headers=h), timeout=120) as r:
                txt = r.read().decode()
            break
        except urllib.error.HTTPError as e:
            txt = e.read().decode(); break
        except (urllib.error.URLError, ConnectionError, TimeoutError):
            if attempt == 4: raise
            time.sleep(3 * (attempt + 1))
    # Vercel responses can contain raw control characters that break json.loads
    txt = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", txt)
    return json.loads(txt) if txt else {}


def create(name):
    r = api("POST", "/v10/projects", {"name": name, "framework": "nextjs"})
    print(r.get("id") or json.dumps(r)[:600])


def upload(root, project, name):
    skip_dirs = {"node_modules", ".next", ".vercel", ".git"}
    files = []
    for d, dirs, fs in os.walk(root):
        dirs[:] = [x for x in dirs if x not in skip_dirs]
        for f in fs:
            if f.startswith(".env"):
                continue
            p = os.path.join(d, f)
            b = open(p, "rb").read()
            sha = hashlib.sha1(b).hexdigest()
            res = api("POST", "/v2/files", b, {"Content-Type": "application/octet-stream", "x-vercel-digest": sha, "x-vercel-size": str(len(b))}, raw=True)
            if res and res.get("error"):
                sys.exit(f"upload error {p} {res}")
            files.append({"file": os.path.relpath(p, root), "sha": sha, "size": len(b)})
    print(f"uploaded {len(files)} files")
    dep = api("POST", "/v13/deployments", {"name": name, "project": project, "target": "production", "files": files, "projectSettings": {"framework": "nextjs"}})
    if "id" not in dep:
        sys.exit(json.dumps(dep)[:800])
    poll(dep["id"])


def link(project, repo):
    r = api("POST", f"/v9/projects/{project}/link", {"type": "github", "repo": repo, "productionBranch": "main"})
    print("repoId:", (r.get("link") or {}).get("repoId"), "" if r.get("link") else json.dumps(r)[:600])


def gitdeploy(project, name, repo_id):
    dep = api("POST", "/v13/deployments", {"name": name, "project": project, "target": "production",
                                           "gitSource": {"type": "github", "repoId": int(repo_id), "ref": "main"}})
    if "id" not in dep:
        sys.exit(json.dumps(dep)[:800])
    poll(dep["id"])


def poll(dep_id, sha=None, alias=None):
    for _ in range(60):
        time.sleep(10)
        s = api("GET", f"/v13/deployments/{dep_id}")
        st = s.get("readyState")
        if st in ("READY", "ERROR", "CANCELED"):
            got = (s.get("meta") or {}).get("githubCommitSha", "")
            print(st, "sha", got[:7] or "(upload)", "aliases", s.get("alias"))
            if sha and got and not got.startswith(sha[:7]):
                print("FAIL: deployed sha does not match")
            if alias and alias not in (s.get("alias") or []):
                print(f"FAIL: {alias} not in aliases")
            return st
    print("timed out waiting")


def wait(project, sha=None, alias=None):
    sha = sha or subprocess.run(["git", "rev-parse", "HEAD"], capture_output=True, text=True).stdout.strip()
    for _ in range(30):
        d = api("GET", f"/v6/deployments?projectId={project}&target=production&limit=5")
        dep = next((x for x in d.get("deployments", []) if (x.get("meta") or {}).get("githubCommitSha", "").startswith(sha[:7])), None)
        if dep:
            print("deployment", dep["uid"], "for", sha[:7])
            return poll(dep["uid"], sha, alias)
        time.sleep(10)
    print("no deployment found for", sha[:7], "(auto-deploy may not have fired: use gitdeploy)")


if __name__ == "__main__":
    cmd, *a = sys.argv[1:] or ["help"]
    {"create": create, "upload": upload, "link": link, "gitdeploy": gitdeploy, "wait": wait}.get(cmd, lambda *x: print(__doc__))(*a)
