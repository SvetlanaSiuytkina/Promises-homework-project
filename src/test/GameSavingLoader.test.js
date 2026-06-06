import GameSavingLoader from '../GameSavingLoader.js';

test('successful data loading and parsing', async () => {
  const expectData = {
    id: 9,
    created: 1546300800,
    userInfo: {
      id: 1,
      name: 'Hitman',
      level: 10,
      points: 2000
    }
  };

  const result = await GameSavingLoader.load();
  expect(result).toEqual(expectData);
});

test('should throw an error if the Promise chain fails', async () => {
  try {
    await GameSavingLoader.load();
  }
  catch(error) {
    expect(error).toEqual('Ошибка');
  }
});
