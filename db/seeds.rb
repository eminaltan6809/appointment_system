# db/seeds.rb
Doctor.create!([
  { name: "Dr. House", specialization: "Diagnostic Medicine" },
  { name: "Dr. Wilson", specialization: "Oncology" },
  { name: "Dr. Cuddy", specialization: "Endocrinology" }
])

puts "Created #{Doctor.count} doctors."
