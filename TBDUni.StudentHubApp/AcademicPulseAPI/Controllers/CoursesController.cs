using Microsoft.AspNetCore.Mvc;

namespace AcademicPulseAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CoursesController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetCourses()
        {
            var courses = new[]
            {
                new { id = 1, name = "Lập trình C#", credits = 3 },
                new { id = 2, name = "Kinh tế vĩ mô", credits = 2 },
                new { id = 3, name = "Giải tích 2", credits = 3 }
            };

            return Ok(courses);
        }
    }
}