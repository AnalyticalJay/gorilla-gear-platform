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
- [ ] Pending approval state management
- [ ] Admin approval/rejection workflow
- [ ] Approval notification emails
- [ ] Member status dashboard

## Phase 4: Product Catalogue
- [ ] Brand sidebar with filtering
- [ ] Category filters
- [ ] Search functionality
- [ ] Product cards with image gallery
- [ ] Specifications and dosage display
- [ ] Stock status indicators
- [ ] Pagination
- [ ] Lazy-load product images

## Phase 5: Quote Builder
- [ ] Add products to quote
- [ ] Quantity adjustment
- [ ] Referral code field
- [ ] Notes section
- [ ] Save draft quotes
- [ ] Submit quote requests
- [ ] Quote summary display

## Phase 6: Admin Quote Review
- [ ] View submitted quotes queue
- [ ] Amend quantities and pricing
- [ ] Approve or reject quotes
- [ ] Add admin notes
- [ ] Quote status tracking

## Phase 7: EFT Payment Workflow
- [ ] EFT banking details display (only after approval)
- [ ] Payment confirmation workflow
- [ ] Order creation from approved quotes
- [ ] Payment status tracking
- [ ] Payment received notification

## Phase 8: Shipping & Tracking
- [ ] Courier name assignment
- [ ] Tracking number input
- [ ] Order status timeline (Quote Submitted → Approved → Awaiting EFT → Payment Received → Packing → Shipped → Delivered)
- [ ] Customer tracking dashboard
- [ ] Shipping status updates

## Phase 9: Brand Ambassador System
- [ ] Ambassador profile creation
- [ ] Unique referral code generation
- [ ] Personalised referral URLs
- [ ] Free-shipping logic for valid codes
- [ ] Referral code validation in Quote Builder

## Phase 10: Commission Engine
- [ ] 5% commission calculation on payment confirmation
- [ ] Commission status tracking (Pending → Approved → Paid)
- [ ] Ambassador commission history
- [ ] Commission payout workflow
- [ ] Commission cancellation on order cancellation

## Phase 11: Admin Dashboard & Reporting
- [ ] KPI cards (pending approvals, recent quotes, inventory alerts)
- [ ] Sales charts and analytics
- [ ] Ambassador performance widget
- [ ] Pending approvals queue
- [ ] Inventory management
- [ ] Export to Excel/PDF
- [ ] Commission reports

## Phase 12: UI Polish & Testing
- [ ] Responsive design (desktop, tablet, mobile)
- [ ] Dark theme implementation (Gorilla Dark)
- [ ] Animation and micro-interactions
- [ ] Cross-browser testing
- [ ] Performance optimization
- [ ] Security testing
- [ ] Functional testing
- [ ] Final QA and bug fixes
