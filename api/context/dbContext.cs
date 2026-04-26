using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
    public DbSet<CustomerModel> CustomerList { get; set; }

    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options) { }
}
