# TODO: Update Milk Collection with Quality-Based Pricing

## Steps to Complete

- [x] Update MilkCollection model (omdairy/backend/models/MilkCollection.js): Add fat (Number) and snf (Number) fields, remove quality string.
- [x] Update milkcollection routes (omdairy/backend/routes/milkcollection.js): Handle new fat and snf fields in CRUD operations.
- [x] Update invoice generation (omdairy/backend/routes/invoice.js): Calculate amount per liter based on fat >=4.0 and snf >=8.5 (40rs/liter), else lower rate (assume 30rs/liter), aggregate per farmer.
- [x] Update MilkCollection component (omdairy/src/components/MilkCollection.js): Change form to input fat and snf as numbers instead of quality string.
- [x] Test the updated functionality: Add milk collections with different fat/snf, generate weekly report, verify amounts.
- [x] Updated MilkCollection model to include ratePerLiter and totalAmount fields.
- [x] Updated milkcollection routes to calculate rate and total amount on POST.
- [x] Updated invoice generation to use pre-calculated totalAmount.
- [x] Updated MilkCollection component to display rate and total amount in table.
