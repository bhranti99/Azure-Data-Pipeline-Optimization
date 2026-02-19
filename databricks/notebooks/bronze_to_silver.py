
# Databricks Notebook: Bronze to Silver Transformation
# Optimizing for Performance and GDPR Compliance

import pyspark.sql.functions as F
from pyspark.sql.types import *

# 1. Configuration & Parameters
dbutils.widgets.text("input_path", "/mnt/bronze/sales/2023/10/01")
dbutils.widgets.text("output_path", "/mnt/silver/sales")

# 2. Read Raw Data (Parquet)
df_raw = spark.read.format("parquet").load(dbutils.widgets.get("input_path"))

# 3. Data Governance: Masking PII (GDPR Compliance)
# Masking email and credit card columns
def mask_pii(df):
    return df.withColumn("Email", F.regexp_replace("Email", r".*@", "masked@")) \
             .withColumn("CreditCard", F.concat(F.lit("****-****-****-"), F.substring("CreditCard", -4, 4)))

# 4. Data Quality & Cleansing
df_cleansed = df_raw.filter(F.col("OrderID").isNotNull()) \
                    .dropDuplicates(["OrderID"]) \
                    .withColumn("IngestedAt", F.current_timestamp()) \
                    .transform(mask_pii)

# 5. Optimized Writing (Partitioned by Year/Month/Day)
# Using Delta Lake for ACID compliance and faster performance
df_cleansed.write.format("delta") \
    .mode("append") \
    .partitionBy("Year", "Month") \
    .option("mergeSchema", "true") \
    .save(dbutils.widgets.get("output_path"))

# 6. Maintenance: Vacuum & Optimize (Performance)
spark.sql(f"OPTIMIZE delta.`{dbutils.widgets.get('output_path')}` ZORDER BY (CustomerID)")
