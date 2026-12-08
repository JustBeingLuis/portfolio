import json
from pathlib import Path
import requests

USERNAME = "JustBeingLuis"
API_URL = f"https://api.github.com/users/{USERNAME}/repos?per_page=100"
BASE_DIR = Path(__file__).resolve().parent
OUTPUT_FILE = BASE_DIR / "portfolio" / "data" / "repos.json"

CURATED_REPOS = [
    "DifussionModelPokemon",
    "Robust-Illuminance-Drone-Detection-Using-Modulo-Images",
    "TaskFlow",
    "CoworkingHub",
    "RabbitMQ-Service",
    "BiblioMatch",
    "DeepWine",
    "EscapeFromHADES-Wiki-Web",
]

HEADERS = {
    "Accept": "application/vnd.github+json",
    "User-Agent": "JustBeingLuis-Portfolio-Updater",
}


def main():
    try:
        response = requests.get(API_URL, headers=HEADERS, timeout=20)
        response.raise_for_status()
        repos = response.json()

        repo_by_name = {
            repo["name"]: repo
            for repo in repos
            if repo.get("name") in CURATED_REPOS
        }

        repos_data = []
        for repo_name in CURATED_REPOS:
            repo = repo_by_name.get(repo_name)
            if not repo:
                continue

            try:
                lang_response = requests.get(
                    repo["languages_url"], headers=HEADERS, timeout=20
                )
                lang_response.raise_for_status()
                languages = lang_response.json()
                language_array = [
                    lang
                    for lang, _ in sorted(
                        languages.items(), key=lambda item: item[1], reverse=True
                    )
                ]
            except requests.RequestException:
                language_array = (
                    [repo["language"]] if repo.get("language") else []
                )

            default_branch = repo.get("default_branch") or "main"
            banner_url = (
                f"https://raw.githubusercontent.com/{USERNAME}/"
                f"{repo['name']}/{default_branch}/banner.png"
            )

            repos_data.append(
                {
                    "name": repo["name"],
                    "html_url": repo["html_url"],
                    "homepage": repo.get("homepage") or "",
                    "languages": language_array,
                    "description": repo.get("description") or "",
                    "image_url": banner_url,
                }
            )

        OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)
        with open(OUTPUT_FILE, "w", encoding="utf-8") as file_obj:
            json.dump(repos_data, file_obj, ensure_ascii=False, indent=2)
            file_obj.write("\n")

        print(f"Repositorios actualizados ({len(repos_data)}) en {OUTPUT_FILE}")
    except (requests.RequestException, OSError, ValueError) as exc:
        print(f"Error al obtener repositorios: {exc}")
        raise SystemExit(1) from exc


if __name__ == "__main__":
    main()
