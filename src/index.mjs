export async function loadAsset(request,allowed,cache,network){
  if(request.method!=='GET'||!allowed.has(request.url))return network(request);
  let response;
  try { response=await network(request) }
  catch(error){
    const old=await cache.match(request);
    if(old)return old;
    throw error;
  }
  if(response.ok&&response.headers.get('cache-control')?.includes('public'))
    await cache.put(request,response.clone());
  return response;
}
