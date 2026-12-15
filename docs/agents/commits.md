# Commit guidelines

## 📝 Git Workflow & Commit Standards

### Format des Messages de Commit

Suivre les conventions de commits pour une historique claire :

```
type(scope): description

[corps optionnel]

[footer optionnel]
```

**Types**:
- `feat`: Nouvelle fonctionnalité
- `fix`: Correction de bug
- `docs`: Modifications de documentation
- `style`: Changements de style de code (formatting, etc.)
- `refactor`: Refactoring de code
- `perf`: Améliorations de performance
- `test`: Ajout ou mise à jour de tests
- `build`: Changements du système de build
- `ci`: Changements de configuration CI
- `chore`: Tâches de maintenance

**Scope (optionnel)**:
- Nom du client: `chillpaws`, `dipaolo`, `showcase`, `webtrine`
- Nom du composant: `navbar`, `footer`, `banner`, `contact`
- Nom du module: `i18n`, `store`, `theme`, `build`

**Exemples**:
```bash
feat(chillpaws): add new banner component with video background
fix(navbar): resolve mobile menu closing issue
docs: update AGENTS.md with testing guidelines
refactor(theme): migrate from JS to TypeScript
perf: optimize image loading with lazy loading
test(banner): add integration tests for responsive behavior
```

