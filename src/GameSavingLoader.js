import json from './parser.js';
import read from './reader.js';

export default class GameSavingLoader {
  static load() {
    read()
      .then(data => {
        return json(data);
      })
      .then(stringData => {
        return JSON.parse(stringData);
      })
      .catch(error => {
        throw new Error('Ошибка');
      })
    }
}
