import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create organization
  const organization = await prisma.organization.create({
    data: {
      name: 'MediCare Pharmacy',
      slug: 'medicare-pharmacy',
    },
  })

  // Create branch
  const branch = await prisma.branch.create({
    data: {
      name: 'Main Branch',
      address: '123 Medical Street, Health City',
      phone: '+91-9876543210',
      organizationId: organization.id,
    },
  })

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 12)

  const superAdmin = await prisma.user.create({
    data: {
      email: 'admin@medicare.com',
      password: hashedPassword,
      name: 'Super Admin',
      role: 'SUPER_ADMIN',
      organizationId: organization.id,
      branchId: branch.id,
    },
  })

  const manager = await prisma.user.create({
    data: {
      email: 'manager@medicare.com',
      password: hashedPassword,
      name: 'Branch Manager',
      role: 'MANAGER',
      organizationId: organization.id,
      branchId: branch.id,
    },
  })

  const cashier = await prisma.user.create({
    data: {
      email: 'cashier@medicare.com',
      password: hashedPassword,
      name: 'Cashier',
      role: 'CASHIER',
      organizationId: organization.id,
      branchId: branch.id,
    },
  })

  // Create products
  const products = [
    {
      name: 'Paracetamol 500mg',
      genericName: 'Acetaminophen',
      brand: 'Tylenol',
      barcode: '1234567890123',
      category: 'Pain Relief',
      unit: 'tablets',
      unitPrice: 2.50,
      mrp: 3.00,
    },
    {
      name: 'Amoxicillin 250mg',
      genericName: 'Amoxicillin',
      brand: 'Amoxil',
      barcode: '1234567890124',
      category: 'Antibiotic',
      unit: 'capsules',
      unitPrice: 15.00,
      mrp: 18.00,
    },
    {
      name: 'Ibuprofen 400mg',
      genericName: 'Ibuprofen',
      brand: 'Advil',
      barcode: '1234567890125',
      category: 'Pain Relief',
      unit: 'tablets',
      unitPrice: 5.00,
      mrp: 6.00,
    },
    {
      name: 'Omeprazole 20mg',
      genericName: 'Omeprazole',
      brand: 'Prilosec',
      barcode: '1234567890126',
      category: 'Digestive',
      unit: 'capsules',
      unitPrice: 8.00,
      mrp: 10.00,
    },
    {
      name: 'Metformin 500mg',
      genericName: 'Metformin',
      brand: 'Glucophage',
      barcode: '1234567890127',
      category: 'Diabetes',
      unit: 'tablets',
      unitPrice: 12.00,
      mrp: 15.00,
    },
  ]

  const createdProducts = []
  for (const productData of products) {
    const product = await prisma.product.create({
      data: {
        ...productData,
        organizationId: organization.id,
      },
    })
    createdProducts.push(product)
  }

  // Create stock items
  const stockItems = [
    { productId: createdProducts[0].id, batchNumber: 'BATCH001', expiryDate: new Date('2025-12-31'), quantity: 100, unitPrice: 2.50 },
    { productId: createdProducts[0].id, batchNumber: 'BATCH002', expiryDate: new Date('2024-06-30'), quantity: 50, unitPrice: 2.30 },
    { productId: createdProducts[1].id, batchNumber: 'BATCH003', expiryDate: new Date('2025-08-15'), quantity: 200, unitPrice: 15.00 },
    { productId: createdProducts[2].id, batchNumber: 'BATCH004', expiryDate: new Date('2025-10-20'), quantity: 150, unitPrice: 5.00 },
    { productId: createdProducts[3].id, batchNumber: 'BATCH005', expiryDate: new Date('2025-11-30'), quantity: 80, unitPrice: 8.00 },
    { productId: createdProducts[4].id, batchNumber: 'BATCH006', expiryDate: new Date('2025-09-15'), quantity: 120, unitPrice: 12.00 },
  ]

  for (const stockData of stockItems) {
    await prisma.stockItem.create({
      data: stockData,
    })
  }

  // Create sample sales
  const sales = [
    {
      invoiceNumber: 'INV-001',
      customerName: 'John Doe',
      customerPhone: '+91-9876543211',
      subtotal: 25.00,
      tax: 2.50,
      total: 27.50,
      paymentMethod: 'CASH',
      paymentStatus: 'COMPLETED',
    },
    {
      invoiceNumber: 'INV-002',
      customerName: 'Jane Smith',
      customerPhone: '+91-9876543212',
      subtotal: 45.00,
      tax: 4.50,
      total: 49.50,
      paymentMethod: 'CARD',
      paymentStatus: 'COMPLETED',
    },
  ]

  for (const saleData of sales) {
    const sale = await prisma.sale.create({
      data: {
        ...saleData,
        organizationId: organization.id,
        branchId: branch.id,
        userId: cashier.id,
      },
    })

    // Add sale items
    if (saleData.invoiceNumber === 'INV-001') {
      await prisma.saleItem.createMany({
        data: [
          {
            saleId: sale.id,
            productId: createdProducts[0].id,
            quantity: 10,
            unitPrice: 2.50,
            total: 25.00,
          },
        ],
      })
    } else {
      await prisma.saleItem.createMany({
        data: [
          {
            saleId: sale.id,
            productId: createdProducts[1].id,
            quantity: 2,
            unitPrice: 15.00,
            total: 30.00,
          },
          {
            saleId: sale.id,
            productId: createdProducts[2].id,
            quantity: 3,
            unitPrice: 5.00,
            total: 15.00,
          },
        ],
      })
    }
  }

  // Create accounting entries
  const accountingEntries = [
    {
      type: 'INCOME',
      category: 'Sales',
      description: 'Daily sales revenue',
      amount: 77.00,
    },
    {
      type: 'EXPENSE',
      category: 'Rent',
      description: 'Monthly rent payment',
      amount: 5000.00,
    },
    {
      type: 'EXPENSE',
      category: 'Utilities',
      description: 'Electricity and water bills',
      amount: 1500.00,
    },
  ]

  for (const entryData of accountingEntries) {
    await prisma.accountingEntry.create({
      data: {
        ...entryData,
        organizationId: organization.id,
        branchId: branch.id,
        userId: manager.id,
      },
    })
  }

  // Create subscription
  await prisma.subscription.create({
    data: {
      plan: 'PROFESSIONAL',
      status: 'ACTIVE',
      currentPeriodStart: new Date(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      organizationId: organization.id,
    },
  })

  // Create audit logs
  const auditLogs = [
    {
      action: 'CREATE',
      entityType: 'USER',
      entityId: superAdmin.id,
      newValues: { name: superAdmin.name, email: superAdmin.email, role: superAdmin.role },
      organizationId: organization.id,
      userId: superAdmin.id,
      ipAddress: '127.0.0.1',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
    {
      action: 'CREATE',
      entityType: 'PRODUCT',
      entityId: createdProducts[0].id,
      newValues: { name: createdProducts[0].name, brand: createdProducts[0].brand },
      organizationId: organization.id,
      userId: superAdmin.id,
      ipAddress: '127.0.0.1',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    },
  ]

  for (const logData of auditLogs) {
    await prisma.auditLog.create({
      data: logData,
    })
  }

  console.log('✅ Database seeded successfully!')
  console.log('👤 Test users created:')
  console.log('   - Super Admin: admin@medicare.com / password123')
  console.log('   - Manager: manager@medicare.com / password123')
  console.log('   - Cashier: cashier@medicare.com / password123')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })