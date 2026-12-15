# Testing instructions

## 🧪 Testing Strategy & Frameworks

### Pyramide de Tests

1. **Tests Unitaires**: Vitest + Testing Library (composants individuels)
2. **Tests d'Intégration**: Vitest + Testing Library (interactions entre modules)
3. **Tests E2E**: Playwright (parcours utilisateur complets)

### Configuration de Test

- **Framework**: Vitest 4
- **Environment**: jsdom pour simuler le DOM
- **Testing Library**: @testing-library/react + @testing-library/user-event
- **Coverage**: @vitest/coverage-v8

### Tests d'Intégration

**Localisation**: Fichiers `.int.tsx` dans dossiers `__tests__`
**Objectif**: Tester les interactions entre composants et le chargement dynamique

**Exemple**:
```typescript
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

// Mock des imports dynamiques
vi.mock('../../../assets/icons/instagram.component.tsx', () => ({
  default: () => <div>Instagram Icon</div>
}));

describe('<FloatingSocials />', () => {
  it('should render social links', () => {
    const socials = { instagram: { link: 'https://instagram.com' } };
    render(<FloatingSocials socials={socials} />);
    expect(screen.getByText('Instagram Icon')).toBeInTheDocument();
  });
});
```

### Best Practices de Test

1. **Mock des imports dynamiques**: Utiliser `vi.mock()` pour les `import.meta.glob`
2. **Tests isolés**: Chaque test doit être indépendant
3. **User-centric**: Tester du point de vue de l'utilisateur
4. **Accessibilité**: Utiliser les queries par rôle ARIA
5. **Async/Await**: Utiliser `waitFor` pour les chargements asynchrones

