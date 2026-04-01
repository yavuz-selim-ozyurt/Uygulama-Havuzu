using Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        // ✅ Kullanıcılar (Login/Register için)
        public DbSet<User> Users { get; set; } = null!;

        // ✅ Todo listesi
        public DbSet<TodoItem> TodoItems { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // PostgreSQL'deki tablo adlarıyla eşleştirme
            modelBuilder.Entity<User>().ToTable("Users");
            modelBuilder.Entity<TodoItem>().ToTable("TodoItems");

            base.OnModelCreating(modelBuilder);
        }
    }
}
