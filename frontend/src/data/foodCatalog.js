import foodCatalog from './foodCatalog.json'

export const getFoodDetails = (name) =>
    foodCatalog[typeof name === 'string' ? name.trim().toLocaleLowerCase() : '']
