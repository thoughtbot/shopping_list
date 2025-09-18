import ShoppingListsShow from '../views/shopping_lists/show'
import ItemsShow from '../views/items/show'
import ChartsIndex from '../views/charts/index'

export const pageIdentifierToPageComponent = {
  'shopping_lists/show': ShoppingListsShow,
  'items/show': ItemsShow,
  'charts/index': ChartsIndex,
}