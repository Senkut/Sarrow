export default async function handler(req, res) {
  const { steamid } = req.query;
  const apiKey = process.env.STEAM_API_KEY; // Se configura en el panel web, nunca en GitHub

  if (!steamid) {
    return res.status(400).json({ error: 'Falta el SteamID64' });
  }

  const url = `https://steampowered.com{apiKey}&steamid=${steamid}&include_appinfo=true&include_played_free_games=true&format=json`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    // Si el perfil es privado, Steam devuelve un objeto vacío
    if (!data.response || !data.response.games) {
      return res.status(404).json({ error: 'No se encontraron juegos. Revisa que el perfil sea público.' });
    }

    res.status(200).json(data.response.games);
  } catch (error) {
    res.status(500).json({ error: 'Error conectando con Steam' });
  }
}
