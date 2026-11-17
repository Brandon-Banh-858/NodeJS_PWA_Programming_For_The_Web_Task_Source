import sqlite3 as sql
from pathlib import Path

# db_folder = Path("database")
# db_path =+ db_folder / "data_source.db"
db_path = "NodeJS_PWA_Programming_For_The_Web_Task_Source/database/data_source.db"

con = sql.connect(db_path)
cur = con.cursor()
data = cur.execute('SELECT * FROM contact_list').fetchall()
print(data)
con.close()
# f = open("public/frontEndData.json", "w")
# f.write("[\n")
# for row in data:
# 	f.write('{\n')
# 	f.write(f'"extID":{row[0]},\n"name":"{row[1]}",\n"hyperlink":"{row[2]}",\n"about":"{row[3]}",\n"image":"{row[4]}",\n"language":"{row[5]}"\n')
# 	if row == data[len(data)-1]:
# 		f.write("}\n")
# 	else:
# 		f.write("},\n")
# f.write("]\n")
# f.close()