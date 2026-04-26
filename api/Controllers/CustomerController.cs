using Microsoft.AspNetCore.Mvc;

namespace api.Controllers
{
    [ApiController]
    [Route("api/customer")]
    public class CustomerController : ControllerBase
    {

        private readonly CustomerService _service;
        private static int _callCount = 0;

        public CustomerController(CustomerService service)
        {
            _service = service;
        }

        [HttpGet("list")]
        public async Task<IActionResult> GetCustomerList() {
            List<CustomerModel> list = await _service.GetAllCustomersAsync();
            return Ok(list); 
        }

        [HttpPost("create")]
        public async Task<IActionResult> CreateCustomer([FromBody] CustomerModel model)
        {
            if (model == null || !ModelState.IsValid)
                return BadRequest("Customer cannot be null.");

            string result = await _service.CreateCustomerAsync(model);

            if (string.IsNullOrEmpty(result))
                return StatusCode(500, "Failed to create customer.");

            return Ok(result);
        }

        [HttpGet("customer/{id}")]
        public async Task<IActionResult> GetCustomer(int id) {
            CustomerModel customer = await _service.GetCustomerByIdAsync(id);

            if(customer == null){
                return NotFound(); 
            }
            
            return Ok(customer); 
        }
    }
}