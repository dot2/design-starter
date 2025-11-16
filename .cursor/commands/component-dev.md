# component-dev

# Component Architecture: Composition Over Configuration

## Core Philosophy

Build components that accept **children** and **behavior props**, not configuration props that predict every use case. Components should manage behavior (focus, keyboard, accessibility) but never dictate layout or structure.

**Golden Rule**: Every prop is a promise to maintain forever. Before adding a prop, ask if composition could solve it instead.

## The Inflection Point: When to Refactor

Watch for these signals that a component needs refactoring to composition:

### Red Flag Props
- ❌ Props accepting nested objects with multiple properties
- ❌ Mutually exclusive props (`showTrend` OR `showComparison`)
- ❌ Props starting with "render", "custom", "also", "additionally"
- ❌ Props controlling positioning (`iconPosition`, `actionPlacement`)
- ❌ Props dictating layout (`stackDirection`, `alignment`, `spacing`)

### Red Flag Implementation
- ❌ Excessive branching based on props
- ❌ Mapping props directly to children (`{showIcon && icon}`)
- ❌ Component files exceeding 300 lines
- ❌ Props that only exist for one specific use case

## Decision Framework

Before adding ANY prop, run through these questions:

1. **Does this control WHERE something appears?**
   - If YES → Use composition, not configuration
   
2. **Am I limiting how consumers structure content?**
   - If YES → Use composition with slots
   
3. **Would different designs need different values?**
   - If YES → You're encoding visual decisions that belong in consumer code
   
4. **Is this really the component's responsibility?**
   - If NO → Let the parent handle it
   
5. **Could this be achieved by rendering children?**
   - If YES → Use composition

6. **Does this control intrinsic behavior (focus, keyboard, a11y)?**
   - If YES → This is a valid prop
   - If NO → Probably use composition

## Component Patterns

### ❌ AVOID: Configuration-Based Components
```tsx
// BAD: Predicting every use case through props
interface StatsCardProps {
  title: string
  value: number
  icon: ReactNode
  trend?: { value: number; direction: 'up' | 'down' }
  comparison?: { label: string; value: number }
  action?: { label: string; onClick: () => void }
  loading?: boolean
  showTooltip?: boolean
  tooltipContent?: string
  valueFormatter?: (value: number) => string
  iconPosition?: 'left' | 'right' | 'top'
}

function StatsCard({ 
  title, 
  value, 
  icon, 
  trend, 
  comparison, 
  action,
  loading,
  showTooltip,
  tooltipContent,
  valueFormatter,
  iconPosition 
}: StatsCardProps) {
  // 500+ lines of conditional rendering
}
```

### ✅ PREFER: Composition-Based Components
```tsx
// GOOD: Composable primitives
function StatsCardRoot({ 
  asChild, 
  children, 
  className 
}: {
  asChild?: boolean
  children: ReactNode
  className?: string
}) {
  const Comp = asChild ? Slot : 'div'
  return <Comp className={cn('card', className)}>{children}</Comp>
}

function StatsCardIcon({ children }: { children: ReactNode }) {
  return <div className="card-icon">{children}</div>
}

function StatsCardTitle({ children }: { children: ReactNode }) {
  return <h3 className="card-title">{children}</h3>
}

function StatsCardValue({ children }: { children: ReactNode }) {
  return <div className="card-value">{children}</div>
}

function StatsCardMeta({ children }: { children: ReactNode }) {
  return <div className="card-meta">{children}</div>
}

function StatsCardFooter({ children }: { children: ReactNode }) {
  return <div className="card-footer">{children}</div>
}

// Export as compound component
export const StatsCard = Object.assign(StatsCardRoot, {
  Icon: StatsCardIcon,
  Title: StatsCardTitle,
  Value: StatsCardValue,
  Meta: StatsCardMeta,
  Footer: StatsCardFooter,
})

// Usage: Infinitely flexible, zero modification needed
<StatsCard>
  <StatsCard.Icon>
    <DollarSign />
    <Badge variant="success">Live</Badge>
  </StatsCard.Icon>
  <StatsCard.Title>
    <Tooltip content="Last 30 days">
      Revenue <InfoIcon />
    </Tooltip>
  </StatsCard.Title>
  <StatsCard.Value>
    {formatCurrency(revenue)}
  </StatsCard.Value>
  <StatsCard.Meta>
    <Trend direction="up" value={12} />
    <Separator orientation="vertical" />
    <span className="text-muted">
      vs {formatCurrency(lastMonth)}
    </span>
  </StatsCard.Meta>
  <StatsCard.Footer>
    <Button onClick={handleViewDetails}>View details</Button>
  </StatsCard.Footer>
</StatsCard>
```

## Valid Props (Keep These Simple)

Props that manage **intrinsic behavior** are valid:
```tsx
✅ value: string          // Component state
✅ onChange: (v) => void  // Behavior callback
✅ disabled: boolean      // Intrinsic behavior
✅ placeholder: string    // Input behavior
✅ autoFocus: boolean     // Focus management
✅ required: boolean      // Form validation
✅ className: string      // Styling escape hatch
✅ asChild: boolean       // Composition pattern (Radix-style)
```

Props that manage **layout or structure** are invalid:
```tsx
❌ showIcon: boolean
❌ iconPosition: 'left' | 'right'
❌ variant: 'compact' | 'expanded' | 'detailed'
❌ renderHeader: () => ReactNode
❌ customFooter: ReactNode
❌ actionPlacement: 'header' | 'footer'
```

## Using Context for Coordination

When subcomponents need to adapt based on parent state, use Context (sparingly):
```tsx
// GOOD: Context for legitimate coordination
const MediaCardContext = createContext<{
  format: MediaFormat
} | null>(null)

function MediaCardRoot({ format, children }: MediaCardProps) {
  const context = useMemo(() => ({ format }), [format])
  return (
    <MediaCardContext.Provider value={context}>
      <div className="media-card">{children}</div>
    </MediaCardContext.Provider>
  )
}

function MediaCardCover({ children }: { children: ReactNode }) {
  const { format } = useMediaCardContext()
  return (
    <div
      className={cn(
        'cover',
        format === 'portrait' && 'aspect-[3/4]',
        format === 'landscape' && 'aspect-[4/3]'
      )}
    >
      {children}
    </div>
  )
}
```

**When to use Context:**
- Multiple subcomponents need to adapt to parent configuration
- Passing props through every level becomes tedious
- The state is truly internal (not user-managed)

**When NOT to use Context:**
- Components work fine independently
- Only one child needs the data
- Simple prop passing is clearer

## Two-Layer Architecture

Build both primitive and convenience layers:

### Layer 1: Primitives (Design System)
```tsx
// Low-level, composable, rarely changes
<Card>
  <Card.Image>
    <img src={product.image} alt={product.name} />
    {product.discount && <Badge>{product.discount}%</Badge>}
  </Card.Image>
  <Card.Title>{product.name}</Card.Title>
  <Card.Price>
    <span className="text-lg font-bold">${product.price}</span>
  </Card.Price>
  <Card.Footer>
    <Button onClick={() => addToCart(product)}>Add to Cart</Button>
  </Card.Footer>
</Card>
```

### Layer 2: Convenience Wrappers (App-Specific)
```tsx
// High-level, domain-specific, uses primitives
interface ProductCardProps {
  product: Product
  onAddToCart: (product: Product) => void
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card>
      <Card.Image>
        <img src={product.image} alt={product.name} />
        {product.discount && <Badge>{product.discount}%</Badge>}
      </Card.Image>
      <Card.Title>{product.name}</Card.Title>
      <Card.Price>
        <span className="text-lg font-bold">${product.price}</span>
        {product.originalPrice && (
          <span className="line-through text-muted">
            ${product.originalPrice}
          </span>
        )}
      </Card.Price>
      <Card.Footer>
        <Button onClick={() => onAddToCart(product)}>
          Add to Cart
        </Button>
      </Card.Footer>
    </Card>
  )
}
```

**Create prop-based wrappers when:**
- Pattern repeats 3+ times
- Pattern is domain-specific (not generic UI)
- You want to enforce consistency
- You want to reduce cognitive load

**Don't create wrappers when:**
- Pattern only appears once or twice
- Pattern varies significantly between uses
- Simple copy-paste is acceptable

## Component Size Guidelines

- **Primitive subcomponents**: 5-15 lines each
- **Root/coordination components**: 20-50 lines
- **High-level wrappers**: 30-100 lines
- **⚠️ If exceeding 300 lines**: Component is doing too much, refactor to composition

## Naming Conventions
```tsx
// ✅ Compound component pattern
export const Card = Object.assign(CardRoot, {
  Image: CardImage,
  Title: CardTitle,
  Content: CardContent,
  Footer: CardFooter,
})

// ✅ Subcomponent naming
function CardTitle() { }
function CardImage() { }

// ❌ Avoid generic names that don't convey structure
function Title() { }
function Image() { }
```

## Implementation Checklist

When building a new component:

- [ ] Started with primitives that accept `children` and `className`
- [ ] Each subcomponent has single responsibility
- [ ] No props controlling layout or positioning
- [ ] No conditional rendering based on configuration props
- [ ] Component manages behavior (focus, keyboard), not structure
- [ ] Tested with multiple composition patterns
- [ ] Can achieve user needs without modifying component
- [ ] Props list is minimal (ideally <5 per subcomponent)

When reviewing an existing component:

- [ ] Component has <10 props
- [ ] No object props with nested properties
- [ ] No mutually exclusive props
- [ ] No props starting with "render", "custom", "also"
- [ ] Component file is <300 lines
- [ ] Adding features doesn't require component surgery
- [ ] No comments apologizing for complexity

## Trade-offs to Consider

**Composition Costs:**
- More verbose in usage
- Easier to create invalid structures
- Less autocomplete guidance
- Steeper learning curve for new developers

**Composition Benefits:**
- Features don't require component modification
- Flexible for unforeseen use cases
- Scales with complexity
- Prevents technical debt accumulation

**Use props-based when:**
- Component has stable, simple API with <5 props
- Limited, well-defined variants (2-3 max)
- Primarily business logic, not presentation
- Used in only 1-2 places

**Use composition when:**
- Component will evolve with features
- Building design system/shared libraries
- Multiple teams with different needs
- Flexibility matters more than brevity

## Examples in Practice

### Search Bar - Before (Bad)
```tsx
interface SearchBarProps {
  placeholder: string       // ✅ Intrinsic
  value: string            // ✅ Intrinsic
  onChange: (v) => void    // ✅ Intrinsic
  showClearButton: boolean // ❌ Should be composition
  showSearchIcon: boolean  // ❌ Should be composition
  loading: boolean         // ❌ Should be composition
  suggestions: string[]    // ❌ Separate component
}
```

### Search Bar - After (Good)
```tsx
// Primitive handles behavior only
interface SearchBarProps {
  placeholder: string
  value: string
  onChange: (v: string) => void
  children?: ReactNode
}

// Usage with composition
<SearchBar
  value={query}
  onChange={setQuery}
  placeholder="Search..."
>
  <SearchBar.Icon><SearchIcon /></SearchBar.Icon>
  {query && (
    <SearchBar.Action onClick={() => setQuery('')}>
      <XIcon />
    </SearchBar.Action>
  )}
  {isLoading && <SearchBar.Loader />}
</SearchBar>

{suggestions.length > 0 && (
  <SuggestionsList>
    {suggestions.map(s => (
      <SuggestionItem key={s.id} onClick={() => handleSelect(s)}>
        {s.title}
      </SuggestionItem>
    ))}
  </SuggestionsList>
)}
```

## Remember

**The Broken Window Theory**: That first "just one more prop" signals that compromise is acceptable. It becomes the pattern everyone follows. Catch it at the inflection point (typically the third optional object prop) and refactor to composition.

**Trust Developers**: Composition trusts developers to compose solutions rather than trying to predict every use case through configuration. The complexity moves from implementation to usage, and that's exactly where it should be.

**Prevent the First Broken Window**: Push back on props that encode layout or structure. Have the discipline to refactor before technical debt accumulates.