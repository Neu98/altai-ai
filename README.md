# Естественные науки и ИИ

[Портал для 5–8 классов](https://neu98.github.io/altai-ai/) · 102 занятия.

Сборка для GitHub Pages хранится в частях. Для локального запуска выполните в папке репозитория

    cat bundle.??? > portal.zip
    unzip -q portal.zip -d site
    python3 -m http.server 8785 --directory site
