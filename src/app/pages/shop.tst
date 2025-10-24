  <!-- Price Filters -->
  <div class="mb-3">
    <button class="btn btn-outline-primary filter-price" data-min="0" data-max="20000">Under ₦20,000</button>
    <button class="btn btn-outline-primary filter-price" data-min="20001" data-max="50000">₦20,001 - ₦50,000</button>
    <button class="btn btn-outline-primary filter-price" data-min="50001">Above ₦50,000</button>
  </div>

  <!-- Product Grid -->
  <div class="row">
    <!-- High-end tool -->
    <div class="col-md-4 mb-4 product-card" data-price="75000">
      <div class="card h-100">
        <img src="dewalt-drill-premium.jpg" class="card-img-top" alt="Dewalt Drill Premium">
        <div class="card-body">
          <h5 class="card-title">Dewalt Drill Set</h5>
          <span class="badge bg-success mb-2">Professional Grade</span>
          <p class="card-text">₦75,000</p>
          <a href="#" class="btn btn-primary w-100">View Product</a>
        </div>
      </div>
    </div>

    <!-- Budget-friendly tool -->
    <div class="col-md-4 mb-4 product-card" data-price="15000">
      <div class="card h-100">
        <img src="dewalt-drill-budget.jpg" class="card-img-top" alt="Dewalt Drill Budget">
        <div class="card-body">
          <h5 class="card-title">Dewalt Drill Set</h5>
          <span class="badge bg-warning text-dark mb-2">Budget-friendly</span>
          <p class="card-text">₦15,000</p>
          <a href="#" class="btn btn-primary w-100">View Product</a>
        </div>
      </div>
    </div>

    <!-- Another high-end tool -->
    <div class="col-md-4 mb-4 product-card" data-price="95000">
      <div class="card h-100">
        <img src="dewalt-saw-premium.jpg" class="card-img-top" alt="Dewalt Saw Premium">
        <div class="card-body">
          <h5 class="card-title">Dewalt Circular Saw</h5>
          <span class="badge bg-success mb-2">Professional Grade</span>
          <p class="card-text">₦95,000</p>
          <a href="#" class="btn btn-primary w-100">View Product</a>
        </div>
      </div>
    </div>

    <!-- Another budget tool -->
    <div class="col-md-4 mb-4 product-card" data-price="18000">
      <div class="card h-100">
        <img src="dewalt-saw-budget.jpg" class="card-img-top" alt="Dewalt Saw Budget">
        <div class="card-body">
          <h5 class="card-title">Dewalt Circular Saw</h5>
          <span class="badge bg-warning text-dark mb-2">Budget-friendly</span>
          <p class="card-text">₦18,000</p>
          <a href="#" class="btn btn-primary w-100">View Product</a>
        </div>
      </div>
    </div>
  </div>
</div>





<!-- Optional JS for filtering by price -->
<script>
  const buttons = document.querySelectorAll('.filter-price');
  const products = document.querySelectorAll('.product-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const min = parseInt(btn.getAttribute('data-min')) || 0;
      const max = parseInt(btn.getAttribute('data-max')) || Infinity;

      products.forEach(prod => {
        const price = parseInt(prod.getAttribute('data-price'));
        if(price >= min && price <= max){
          prod.style.display = 'block';
        } else {
          prod.style.display = 'none';
        }
      });
    });
  });
</script>