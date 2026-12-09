const img = (n) => `/images/product${n}.jpg`

export const products = [
  { id: 1, badge: 'BEST SELLER', name: 'Moist Vanilla Lemon Cupcake with Blueberries', cardTitle: 'Moist vanilla lemon cupcake with blueberries on top', description: 'A soft vanilla cupcake with a refreshing hint of lemon, topped with fresh blueberries.', price: '₱60.00/pc', image: img(1) },
  { id: 2, badge: 'POPULAR', name: 'Moist Chocolate Cupcake with KitKat', cardTitle: 'Moist chocolate cupcake with KitKat', description: 'A rich chocolate cupcake topped with crunchy KitKat pieces for an extra chocolatey treat.', price: '₱55.00/pc', image: img(2) },
  { id: 3, badge: 'NEW', name: 'Blueberry Muffins with Streusel', cardTitle: 'Blueberry muffins with streusel', description: 'A tender blueberry muffin filled with juicy blueberries and topped with a crunchy streusel.', price: '₱75.00/pc', image: img(3) },
  { id: 4, name: 'Biscoff Donut', description: 'A fluffy donut coated with creamy Biscoff spread for a rich caramelized cookie flavor.', price: '₱35.00/pc', image: img(4) },
  { id: 5, name: 'Silvanas', description: 'A delightful frozen cookie sandwich made with buttery layers, creamy filling, and crunchy coating.', price: '₱35.00/pc', image: img(5) },
  { id: 6, name: 'Pork Floss', description: 'A soft and savory pastry topped with flavorful pork floss for a satisfying bite.', price: '₱40.00/pc', image: img(6) },
  { id: 7, name: 'Moist Caramel Cupcake', description: 'A soft, moist cupcake with a sweet and buttery caramel flavor.', price: '₱50.00/pc', image: img(7) },
  { id: 8, name: 'Cream Puff', description: 'A light and airy pastry filled with smooth, sweet cream.', price: '₱30.00/pc', image: img(8) },
  { id: 9, name: 'Cheesy Ensaymada with Salted Egg', cardTitle: 'Cheesy ensaymada with salted egg', description: 'A soft, buttery ensaymada topped with melted cheese and salted egg for a sweet and savory combination.', price: '₱40.00/pc', image: img(9) },
  { id: 10, name: 'Double Chocolate Chip Cookies', cardTitle: 'Double chocolate chip cookies', description: 'A chewy chocolate cookie loaded with chocolate chips for a double dose of chocolate goodness.', price: '₱35.00/pc', image: img(10) },
]

export const showcase = [1, 2, 3, 4, 5].map((n) => `/images/showcase${n}.jpg`)
