exports.handler = async function () {
  const sheetId = "1tiiiWK4RQM_vm97ijUcbovVLDEw1ZwMeiu8P4LK_niY";
  const tabName = "BDD_trimestrielle";
  const url = `https://opensheet.elk.sh/${sheetId}/${encodeURIComponent(tabName)}`;

  try {
    const res = await fetch(url);
    const rows = await res.json();

    return {
      statusCode: 200,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ rows, tabName })
    };
  } catch (e) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: e.toString() })
    };
  }
};
