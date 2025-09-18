export function combineArrays(uv = [], pv = [], amt = []) {
    const result = [];
    const pageNames = new Set([
      ...uv.map(item => item.x),
      ...pv.map(item => item.x),
      ...amt.map(item => item.x)
    ]);

    pageNames.forEach(name => {
      const uvItem = uv.find(item => item.x === name);
      const pvItem = pv.find(item => item.x === name);
      const amtItem = amt.find(item => item.x === name);

      const combined = { name };
      if (uvItem) combined.uv = uvItem.y;
      if (pvItem) combined.pv = pvItem.y;
      if (amtItem) combined.amt = amtItem.y;

      result.push(combined);
    });

    return result;
  }