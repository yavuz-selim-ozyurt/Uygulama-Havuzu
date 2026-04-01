using Domain.Entities;
using Domain.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize] // ⬅️ JWT koruması
    public class TodoController : ControllerBase
    {
        private readonly ITodoRepository _todoRepository;

        public TodoController(ITodoRepository todoRepository)
        {
            _todoRepository = todoRepository;
        }

        [HttpGet]
        public async Task<ActionResult<List<TodoItem>>> GetAll()
        {
            var todos = await _todoRepository.GetAllAsync();
            return Ok(todos);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<TodoItem>> GetById(Guid id)
        {
            var todo = await _todoRepository.GetByIdAsync(id);
            if (todo is null)
                return NotFound(new { message = "Todo item not found." });

            return Ok(todo);
        }

        [HttpPost]
        public async Task<ActionResult> Create([FromBody] TodoItem item)
        {
            if (string.IsNullOrWhiteSpace(item.Title))
                return BadRequest(new { message = "Title is required." });

            item.Id = Guid.NewGuid();
            item.CreatedAt = DateTime.UtcNow;
            await _todoRepository.AddAsync(item);

            return CreatedAtAction(nameof(GetById), new { id = item.Id }, item);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> Update(Guid id, [FromBody] TodoItem updated)
        {
            if (string.IsNullOrWhiteSpace(updated.Title))
                return BadRequest(new { message = "Title is required." });

            var existing = await _todoRepository.GetByIdAsync(id);
            if (existing is null)
                return NotFound(new { message = "Todo item not found." });

            existing.Title = updated.Title;
            existing.IsDone = updated.IsDone;

            await _todoRepository.UpdateAsync(existing);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(Guid id)
        {
            var existing = await _todoRepository.GetByIdAsync(id);
            if (existing is null)
                return NotFound(new { message = "Todo item not found." });

            await _todoRepository.DeleteAsync(id);
            return NoContent();
        }
    }
}
