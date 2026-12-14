
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const hash = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: 310000,
      hash: "SHA-256"
    },
    key,
    256
  );

  const toHex = (bytes) =>
    Array.from(new Uint8Array(bytes))
      .map(b => b.toString(16).padStart(2, "0"))
      .join("");

  return `pbkdf2$310000$${toHex(salt)}$${toHex(hash)}`;
}

export async function onRequestPost(context) {
  try {
    const { request, env } = context;

    if (!request.headers.get("content-type")?.includes("application/json")) {
      return Response.json(
        { success: false, message: "Format de données invalide." },
        { status: 415 }
      );
    }

    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const username = String(body.username || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { success: false, message: "Adresse email invalide." },
        { status: 400 }
      );
    }

    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      return Response.json(
        { success: false, message: "Le nom doit contenir 3 à 20 caractères : lettres, chiffres ou _." },
        { status: 400 }
      );
    }

    if (password.length < 12 || password.length > 128) {
      return Response.json(
        { success: false, message: "Le mot de passe doit contenir entre 12 et 128 caractères." },
        { status: 400 }
      );
    }

    const existing = await env.DB.prepare(
      "SELECT id FROM users WHERE email = ? OR username = ?"
    ).bind(email, username).first();

    if (existing) {
      return Response.json(
        { success: false, message: "Cet email ou ce nom d'utilisateur est déjà utilisé." },
        { status: 409 }
      );
    }

    const id = crypto.randomUUID();
    const passwordHash = await hashPassword(password);

    await env.DB.prepare(
      "INSERT INTO users (id, email, username, password_hash) VALUES (?, ?, ?, ?)"
    ).bind(id, email, username, passwordHash).run();

    return Response.json(
      {
        success: true,
        message: "Compte créé avec succès.",
        user: { id, email, username }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erreur inscription SMACKFUL :", error);

    return Response.json(
      {
        success: false,
        message: "Une erreur est survenue lors de l'inscription."
      },
      { status: 500 }
    );
  }
}
  
    return Response.json(
      { success: false, message: "Une erreur est survenue lors de l'inscription." },
      { status: 500 }
    );
  }
}
