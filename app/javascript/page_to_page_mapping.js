import ShoppingListsShow from '../views/shopping_lists/show'
import ItemsShow from '../views/items/show'
import ChartsIndex from '../views/charts/index'

// export const pageIdentifierToPageComponent = {
//   'shopping_lists/show': ShoppingListsShow,
//   'items/show': ItemsShow,
//   'charts/index': ChartsIndex,
// }

const pageIdentifierToPageComponent = {}
const pages = import.meta.glob('../views/**/*.jsx', {eager: true})

for (const key in pages) {
  if (pages.hasOwnProperty(key)) {
    const identifier = key.replace("../views/", "").split('.')[0];
    pageIdentifierToPageComponent[identifier] = pages[key].default;
  }
}

export { pageIdentifierToPageComponent }