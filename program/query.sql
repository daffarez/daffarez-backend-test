SELECT pendidikan.id_murid, murid.name, pendidikan.status as pendidikan_terakhir, murid.time_create, pendidikan.time_create as time_update
from murid
JOIN pendidikan 
ON murid.id=pendidikan.id_murid
ORDER BY pendidikan.id_murid