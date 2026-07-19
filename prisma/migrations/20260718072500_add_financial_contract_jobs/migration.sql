CREATE TABLE `financial_contract_jobs` (
  `id` VARCHAR(191) NOT NULL,
  `jobModule` VARCHAR(191) NOT NULL,
  `title` VARCHAR(191) NOT NULL,
  `pec` VARCHAR(191) NULL,
  `periodRef` VARCHAR(191) NULL,
  `status` VARCHAR(191) NOT NULL DEFAULT 'PROCESSADO',
  `payload` JSON NULL,
  `files` JSON NULL,
  `result` JSON NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL,

  INDEX `financial_contract_jobs_jobModule_idx`(`jobModule`),
  INDEX `financial_contract_jobs_periodRef_idx`(`periodRef`),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
