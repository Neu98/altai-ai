# Естественные науки и ИИ

[Портал для 5–8 классов](https://neu98.github.io/altai-ai/) · 102 занятия.

Для локального запуска соберите базовые материалы и добавьте актуальное оформление из frontend.

    cat bundle.??? > portal.zip
    unzip -qo portal.zip -d site
    cp -a frontend/. site/
    node tests/verify-portal.cjs site
    python3 -m http.server 8785 --directory site
