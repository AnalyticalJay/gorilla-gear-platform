# Gorilla Gear Nutrition Platform - Development TODO

## Phase 1: Foundation
- [x] Database schema design (users, profiles, roles, products, quotes, orders, ambassadors, commissions)
- [x] Authentication system (JWT, session management, role-based access control)
- [x] User roles implementation (Visitor, Customer, Ambassador, Admin)
- [x] Protected routes and middleware
- [x] Security measures (password hashing, input validation, audit logging)

## Phase 2: Public Landing Page
- [x] Landing page layout (hero, features, how-it-works, CTA)
- [x] Feature highlight cards (4 cards)
- [x] How-it-works step sequence (4 steps)
- [x] Call-to-action banner
- [x] Login/Register links for visitors only
- [x] Footer

## Phase 3: Registration & Membership Approval
- [x] Multi-step registration wizard (Personal Details → Address → Terms → Submit)
- [x] Form validation and error handling
- [x] Pending approval state management (backend + frontend wired)
- [x] Admin approval/rejection workflow (backend + frontend wired)
- [x] Approval notification emails (via notifyOwner)
- [x] Member status dashboard (pending state shows after submission)

## Phase 4: Product Catalogue
- [x] Brand sidebar with filtering
- [x] Category filters
- [x] Search functionality
- [x] Product cards with image gallery
- [x] Specifications and dosage display
- [x] Stock status indicators
- [x] Pagination
- [ ] Lazy-load product images

## Phase 5: Quote Builder
- [x] Add products to quote
- [x] Quantity adjustment
- [x] Referral code field
- [x] Notes section
- [x] Save draft quotes (UI ready)
- [x] Submit quote requests (UI ready)
- [x] Quote summary display

## Phase 6: Admin Quote Review
- [x] View submitted quotes queue (backend + frontend wired)
- [ ] Amend quantities and pricing (backend procedure needed)
- [x] Approve or reject quotes (backend + frontend wired)
- [ ] Add admin notes (backend integration)
- [x] Quote status tracking (backend + frontend)

## Phase 7: EFT Payment Workflow
- [x] EFT banking details display (only after approval)
- [x] Payment confirmation workflow (UI ready)
- [x] Order creation from approved quotes (backend procedure)
- [x] Payment status tracking (UI ready)
- [ ] Payment received notification (backend integration)

## Phase 8: Shipping & Tracking
- [x] Courier name assignment (UI ready)
- [x] Tracking number input (UI ready)
- [x] Order status timeline (Quote Submitted → Approved → Awaiting EFT → Payment Received → Packing → Shipped → Delivered)
- [x] Customer tracking dashboard
- [ ] Shipping status updates

## Phase 9: Brand Ambassador System
- [ ] Ambassador profile creation (backend procedure needed)
- [x] Unique referral code generation (UI ready)
- [x] Personalised referral URLs (UI ready)
- [x] Free-shipping logic for valid codes (backend validation)
- [x] Referral code validation in Quote Builder (backend procedures)

## Phase 10: Commission Engine
- [x] 5% commission calculation on payment confirmation (backend procedures)
- [x] Commission status tracking (Pending → Approved → Paid) (backend procedures)
- [x] Ambassador commission history (backend procedures)
- [x] Commission payout workflow (UI ready)
- [ ] Commission cancellation on order cancellation (backend integration)

## Phase 11: Admin Dashboard & Reporting
- [x] KPI cards (pending approvals, recent quotes, inventory alerts)
- [ ] Sales charts and analytics
- [ ] Ambassador performance widget
- [x] Pending approvals queue (UI ready)
- [ ] Inventory management
- [ ] Export to Excel/PDF
- [ ] Commission reports

## Phase 12: UI Polish & Testing
- [x] Responsive design (desktop, tablet, mobile) - Grid layouts with md: breakpoints
- [x] Dark theme implementation (Gorilla Dark) - OKLCH colors with green accent
- [x] Animation and micro-interactions - CSS utilities added (fade, slide, pulse, transitions)
- [ ] Cross-browser testing
- [ ] Performance optimization - Lazy loading, optimized queries, code splitting
- [ ] Security testing
- [ ] Functional testing
- [ ] Final QA and bug fixes
