
-- SQL Optimization & Governance Strategy (Gold Layer)

-- 1. Clustered Columnstore Index (CCI) for Fact Tables
-- Designed for 30% speedup in analytical aggregations
CREATE CLUSTERED COLUMNSTORE INDEX CCI_FactSales 
ON dw.FactSales
WITH (DROP_EXISTING = OFF, COMPRESSION_DELAY = 0);

-- 2. Performance: Update Statistics Post-Load
CREATE STATISTICS Stats_SalesDate ON dw.FactSales(OrderDateKey);

-- 3. Data Governance: Row-Level Security (RLS)
-- Ensuring Regional Managers only see their own data (RBAC)
CREATE FUNCTION Security.fn_securitypredicate(@Region AS sysname)
    RETURNS TABLE
WITH SCHEMABINDING
AS
    RETURN SELECT 1 AS fn_securitypredicate_result
    WHERE @Region = USER_NAME() OR USER_NAME() = 'DataOwner';

CREATE SECURITY POLICY SalesFilter
ADD FILTER PREDICATE Security.fn_securitypredicate(SalesRegion)
ON dw.FactSales
WITH (STATE = ON);

-- 4. Dynamic Data Masking (DDM)
ALTER TABLE dw.DimCustomer
ALTER COLUMN PhoneNumber ADD MASKED WITH (FUNCTION = 'partial(2, "XXX-XXX", 2)');
