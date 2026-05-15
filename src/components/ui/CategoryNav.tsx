import type { Category } from '../../hooks/useRestaurantData';
import './CategoryNav.css';

interface CategoryNavProps {
  categories: Category[];
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
}

export function CategoryNav({ categories, activeCategoryId, onSelectCategory }: CategoryNavProps) {
  // Sort categories by order just in case
  const sortedCategories = [...categories].sort((a, b) => a.order - b.order);

  return (
    <div className="category-nav">
      <div className="category-nav-scroll">
        {sortedCategories.map((category) => (
          <button
            key={category.id}
            className={`category-pill ${activeCategoryId === category.id ? 'active' : ''}`}
            onClick={() => onSelectCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}
