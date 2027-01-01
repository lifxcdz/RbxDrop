const params = new URLSearchParams(location.search);
const keys = ["Tempel ID, dapat filenya.","ID atau link model","Tempel","Unduh model","Toolbox: cari model","Cari","Daftar ID (maks. 20)","Unduh ZIP","Hapus riwayat","Satu ID","Gabung ZIP","Riwayat","Panduan"];
const L = {
 id: ["Indonesia", keys.join("|")],
 en: ["English","Paste an ID, get the file.|Model ID or link|Paste|Download model|Toolbox: search models|Search|ID list (max 20)|Download ZIP|Clear history|Single|ZIP|History|Guide"],
 ms: ["Melayu","Tampal ID, dapat failnya.|ID atau pautan model|Tampal|Muat turun model|Toolbox: cari model|Cari|Senarai ID (maks. 20)|Muat turun ZIP|Padam sejarah|Satu ID|Gabung ZIP|Sejarah|Panduan"],
 es: ["Español","Pega un ID y obtén el archivo.|ID o enlace del modelo|Pegar|Descargar modelo|Toolbox: buscar modelos|Buscar|Lista de ID (máx. 20)|Descargar ZIP|Borrar historial|Un ID|Unir ZIP|Historial|Guía"],
 pt: ["Português","Cole um ID e receba o arquivo.|ID ou link do modelo|Colar|Baixar modelo|Toolbox: buscar modelos|Buscar|Lista de IDs (máx. 20)|Baixar ZIP|Limpar histórico|Um ID|Juntar ZIP|Histórico|Guia"],
 fr: ["Français","Collez un ID, recevez le fichier.|ID ou lien du modèle|Coller|Télécharger|Toolbox : chercher|Chercher|Liste d’ID (20 max.)|Télécharger ZIP|Effacer l’historique|Un ID|ZIP groupé|Historique|Guide"],
 de: ["Deutsch","ID einfügen, Datei erhalten.|Modell-ID oder Link|Einfügen|Modell laden|Toolbox: Modelle suchen|Suchen|ID-Liste (max. 20)|ZIP laden|Verlauf löschen|Eine ID|ZIP|Verlauf|Hilfe"],
 ja: ["日本語","IDを貼ってファイルを入手。|モデルIDまたはリンク|貼り付け|ダウンロード|ツールボックス検索|検索|ID一覧（最大20）|ZIPを保存|履歴を消去|単体|まとめて|履歴|ガイド"],
 ko: ["한국어","ID를 붙여넣고 파일을 받으세요.|모델 ID 또는 링크|붙여넣기|다운로드|도구상자 검색|검색|ID 목록 (최대 20)|ZIP 받기|기록 삭제|단일|ZIP 묶기|기록|안내"],
 zh: ["中文","粘贴 ID，获取文件。|模型 ID 或链接|粘贴|下载模型|工具箱：搜索模型|搜索|ID 列表（最多 20）|下载 ZIP|清除记录|单个|合并 ZIP|记录|指南"]
};
