export async function POST(request: Request) {
  const item = await request.json();

  return Response.json({
    success: true,
    cart: [item],
    checkout: "WhatsApp",
    phone: "51900961804"
  });
}
