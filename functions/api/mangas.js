
export async function onRequestGet(context) {
  try {
    const mangas = await context.env.DB.prepare(`
      SELECT
        mangas.id,
        mangas.title,
        mangas.description,
        mangas.cover_url,
        mangas.genre,
        mangas.status,
        mangas.created_at,
        users.username AS creator
      FROM mangas
      LEFT JOIN users ON mangas.creator_id = users.id
      ORDER BY mangas.created_at DESC
    `).all();

    return Response.json({
      success: true,
      total: mangas.results.length,
      mangas: mangas.results
    });

  } catch (error) {
    return Response.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}
