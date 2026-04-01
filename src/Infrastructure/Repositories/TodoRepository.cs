using Domain.Entities;
using Domain.Interfaces;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence.Repositories
{
    public class TodoRepository : ITodoRepository
    {
        private readonly AppDbContext _context;

        public TodoRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<TodoItem>> GetAllAsync()
        {
            return await _context.TodoItems
                .OrderByDescending(t => t.CreatedAt)
                .ToListAsync();
        }

        public async Task<TodoItem?> GetByIdAsync(Guid id)
        {
            return await _context.TodoItems.FindAsync(id);
        }

        public async Task AddAsync(TodoItem item)
        {
            if (item is null) throw new ArgumentNullException(nameof(item));

            // Sadece boþsa atama yap (controller da atýyorsa çakýþma olmasýn)
            if (item.Id == Guid.Empty)
                item.Id = Guid.NewGuid();

            if (item.CreatedAt == default)
                item.CreatedAt = DateTime.UtcNow;

            await _context.TodoItems.AddAsync(item);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(TodoItem item)
        {
            if (item is null) throw new ArgumentNullException(nameof(item));

            var existing = await _context.TodoItems.FindAsync(item.Id);
            if (existing is null) return;

            existing.Title = item.Title;
            existing.IsDone = item.IsDone;
            // gerekiyorsa diðer updatable alanlar buraya eklenir

            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(Guid id)
        {
            var item = await _context.TodoItems.FindAsync(id);
            if (item is null) return;

            _context.TodoItems.Remove(item);
            await _context.SaveChangesAsync();
        }
    }
}
