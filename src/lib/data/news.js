import { projects } from './research.js';

export const newsCategories = /** @type {const} */ ([
	'Publication', 'Conference', 'Service', 'Funding', 'Lab', 'Lab Life'
]);

// Resolve links shared before the categories were consolidated.
/** @param {string | null} category */
export function newsCategory(category) {
	switch (category) {
		case 'Open Campus':
		case 'People': return 'Lab';
		case 'Invited seminar': return 'Conference';
		case 'Lab life': return 'Lab Life';
		default: return category;
	}
}

// Newest first. Use a cover, photos, a project ID, or just a label.
/**
 * @typedef {{ author: string, source: string, license?: string, licenseUrl?: string, resized?: boolean }} Credit
 * @typedef {{ src: string, caption: string, ja: string, portrait?: boolean, credit?: Credit }} NewsPhoto
 * @typedef {{
 *   slug: string, date: string, category: (typeof newsCategories)[number], title: string, ja: string,
 *   content: string, contentJapanese: string, label?: string, project?: string,
 *   cover?: string, logo?: boolean, photos?: NewsPhoto[], portraits?: string[]
 * }} Story
 */

/** @type {Story[]} */
const stories = [
	{
		"slug": "shohei-mori-visit",
		"date": "2026.12.23",
		"category": "Lab",
		"title": "Dr. Shohei Mori from the University of Stuttgart visits Shibaura",
		"ja": "シュトゥットガルト大学の森尚平先生が芝浦工業大学を訪問",
		"label": "Invited Talk",
		"content": "We welcomed <a href=\"https://mugichoko445.github.io/\">Dr. Shohei Mori</a> from the University of Stuttgart to Shibaura Institute of Technology for an invited visit.<br><br>Dr. Mori leads a research group at the University of Stuttgart’s Visualization Research Center (VISUS). His research focuses on human-centered 3D vision for XR, exploring how to capture real-world environments and use them in immersive experiences. He and Hu previously worked together as colleagues at TU Graz.<br><br>During his visit, Dr. Mori gave a talk to students from VR- and HCI-related laboratories in the Media Course. He shared insights into XR research in Europe and introduced work from the past two years, offering students an opportunity to learn about new ideas and perspectives in the field.<br><br>After the talk, members of the participating laboratories also presented their research and demonstrations to Dr. Mori, creating an opportunity to exchange ideas and discuss ongoing work.",
		"contentJapanese": "シュトゥットガルト大学の<a href=\"https://mugichoko445.github.io/\">森尚平先生</a>を芝浦工業大学にお招きしました。<br><br>森先生は、シュトゥットガルト大学のVisualization Research Center（VISUS）で研究グループを率いています。人間中心のXRのための3Dビジョンを専門とし、現実世界を捉え、没入型体験に活用するための研究に取り組まれています。胡とは、グラーツ工科大学で共に研究に携わった元同僚です。<br><br>今回の訪問では、メディアコースのVR・HCIに関連する研究室の学生に向けてご講演いただきました。ヨーロッパにおけるXR研究の様子や、この2年ほどの研究成果をご紹介いただき、学生にとって、この分野の新しいアイデアや視点に触れる貴重な機会となりました。<br><br>講演後には、参加した研究室のメンバーがそれぞれの研究やデモを森先生に紹介し、研究について意見交換を行いました。",
		"photos": [
			{
				"src": "/images/news/1000017104.jpg",
				"caption": "Dr. Shohei Mori and Hu at Shibaura Institute of Technology",
				"ja": "芝浦工業大学にて森尚平先生と胡"
			}
		]
	},
	{
		"slug": "vrst-2026",
		"date": "2026.11.16–18",
		"category": "Conference",
		"title": "Hu attended ACM VRST 2026 as a Student Volunteer Chair",
		"ja": "胡が学生ボランティア委員長としてACM VRST 2026に参加",
		"content": "Xiaodan Hu served as a Student Volunteer Chair at <a href=\"https://vrst.acm.org/vrst2026/\">ACM VRST 2026</a> in Sendai. Thank you to all the student volunteers who helped run the symposium!",
		"contentJapanese": "胡が仙台で開催された<a href=\"https://vrst.acm.org/vrst2026/\">ACM VRST 2026</a>で学生ボランティア委員長を務めました。大会運営を支えてくださった学生ボランティアの皆さん、ありがとうございました！",
		"photos": [
			{
				"src": "/images/news/2026-8-1600.jpg",
				"caption": "Student volunteers with the Student Volunteer Chairs and General Chair",
				"ja": "学生ボランティア、学生ボランティア委員長、大会長の集合写真"
			},
			{
				"src": "/images/news/2026-9-1600.jpg",
				"caption": "At the VRST banquet, Xiaodan Hu and Kazuki Takashima (College of Systems Engineering and Science) with Hiroyuki Manabe (College of Engineering) and their students from Shibaura Institute of Technology.",
				"ja": "VRSTの懇親会にて、芝浦工業大学システム理工学部の胡と高嶋和毅先生、工学部の真鍋宏幸先生、そして学生の皆さん。"
			}
		],
		"cover": "/images/news/2026-8-680.jpg"
	},
	{
		"slug": "farewell-michael",
		"date": "2026.08.28",
		"category": "Lab Life",
		"title": "A farewell dinner for Michael Rauscher",
		"ja": "Michael Rauscherさんの送別会",
		"content": "We gathered for dinner to say goodbye to Michael Rauscher, who joined us in April as a visiting student from TU Graz. Thank you for spending the summer with us, Michael!",
		"contentJapanese": "4月にグラーツ工科大学から訪問学生として来たMichael Rauscherさんを囲んで、送別会を開きました。Michaelさん、またお会いしましょう！",
		"photos": [
			{
				"src": "/images/news/2026-7-1600.jpg",
				"caption": "AID Lab at Michael’s farewell dinner",
				"ja": "研究室のメンバーとMichaelさん"
			}
		],
		"cover": "/images/news/2026-7-680.jpg"
	},
	{
		"slug": "varifocal-published",
		"date": "2026.08.28",
		"category": "Publication",
		"title": "Varifocal display paper accepted and published in Virtual Reality",
		"ja": "焦点可変ディスプレイの論文が『Virtual Reality』に採択・掲載",
		"content": "Our paper <a href='/projects/varifocal-vac'>Varifocal Displays Reduce the Impact of the Vergence-Accommodation Conflict on 3D Pointing Performance in Augmented Reality Systems</a> was accepted by <strong>Virtual Reality</strong> on August 18 and <a href=\"https://doi.org/10.1007/s10055-026-01473-5\">published online</a> on August 28, 2026 (Vol. 31, Article 8, 2027). We investigated how adjusting the display’s focal distance affects 3D pointing in AR.",
		"contentJapanese": "焦点可変ディスプレイを用いて、輻輳調節矛盾がAR空間での3Dポインティングに及ぼす影響を軽減する<a href=\"/projects/varifocal-vac\">研究論文</a>が、2026年8月18日に『Virtual Reality』に採択され、8月28日に<a href=\"https://doi.org/10.1007/s10055-026-01473-5\">オンラインで公開</a>されました（第31巻、論文番号8、2027年）。",
		"project": "varifocal-vac",
		"photos": [
			{
				"src": "/images/projects/varifocal-vac.jpg",
				"caption": "Varifocal display prototype",
				"ja": "焦点可変ディスプレイの試作機"
			},
			{
				"src": "/images/projects/varifocal-vac1.jpg",
				"caption": "3D pointing task with the varifocal display prototype",
				"ja": "焦点可変ディスプレイの試作機を用いた3Dポインティング課題"
			}
		]
	},
	{
		"slug": "kakenhi-2026",
		"category": "Funding",
		"title": "Research Activity Start-up grant awarded",
		"ja": "科研費「研究活動スタート支援」に採択",
		"label": "JSPS KAKENHI",
		"date": "2026.08",
		"content": "Hu has been selected as PI for <strong>JSPS KAKENHI Grant-in-Aid for Research Activity Start-up</strong>.",
		"contentJapanese": "胡が研究代表者として<strong>JSPS 科研費 研究活動スタート支援</strong>に採択されました。",
		"photos": [
			{
				"src": "/images/news/kakenhi.jpg",
				"caption": "KAKENHI",
				"ja": "科学研究費助成事業",
				"credit": {
					"author": "JSPS · 日本学術振興会",
					"source": "https://www.jsps.go.jp/j-grantsinaid/01_seido/07_kakenhilogo/index_kakenhi_logo.html"
				}
			}
		],
		"logo": true
	},
	{
		"slug": "open-campus-2026",
		"date": "2026.08.01–02",
		"category": "Lab",
		"title": "AID Lab welcomes visitors to Open Campus 2026",
		"ja": "オープンキャンパス2026を開催しました",
		"content": "Shibaura Institute of Technology held its Open Campus on August 1 and 2. Thank you to everyone who visited AID Lab!",
		"contentJapanese": "8月1日・2日に芝浦工業大学のオープンキャンパスを開催しました。AID Labにお越しくださった皆さま、ありがとうございました！",
		"photos": [
			{
				"src": "/images/news/2026-2-1600.jpg",
				"caption": "AID Lab students welcoming visitors",
				"ja": "来場者を迎える研究室の学生たち"
			},
			{
				"src": "/images/news/2026-1-1600.jpg",
				"caption": "The AID Lab exhibition",
				"ja": "研究室の展示風景"
			}
		],
		"cover": "/images/news/2026-2-680.jpg"
	},
	{
		"slug": "shonan-242",
		"date": "2026.06.01–04",
		"category": "Conference",
		"title": "NII Shonan Meeting No. 242 · Seamless Reality",
		"ja": "第242回NII湘南会議に招待参加",
		"content": "Xiaodan Hu was invited to <a href=\"https://shonan.nii.ac.jp/seminars/242/\">NII Shonan Meeting No. 242, Seamless Reality</a>, at Shonan Village Center. Participants discussed how people perceive and move between physical and virtual environments.",
		"contentJapanese": "胡が湘南国際村センターで開催された<a href=\"https://shonan.nii.ac.jp/seminars/242/\">第242回NII湘南会議「Seamless Reality」</a>に招待され、現実空間と仮想空間を行き来するときの知覚や行動について議論しました。",
		"photos": [
			{
				"src": "/images/news/2026-3-1600.jpg",
				"caption": "Meeting participants overlooking the coast",
				"ja": "海を望む丘での集合写真"
			},
			{
				"src": "/images/news/2026-4-1600.jpg",
				"caption": "Calligraphy and messages from participants",
				"ja": "参加者の寄せ書き"
			},
			{
				"src": "/images/news/2026-5-1600.jpg",
				"caption": "Participants outside the meeting venue",
				"ja": "会場前でのひととき"
			},
			{
				"src": "/images/news/2026-6-1600.jpg",
				"caption": "A small group at Shonan Village Center",
				"ja": "湘南国際村センターにて"
			}
		],
		"cover": "/images/news/2026-3-680.jpg"
	},
	{
		"slug": "vrst-chair",
		"category": "Service",
		"title": "Hu joins the VRST 2026 organizing committee",
		"ja": "胡がVRST 2026の学生ボランティア委員長に就任",
		"label": "VRST 2026",
		"date": "2026.06",
		"content": "Hu was appointed <strong>Student Volunteer Chair</strong> for <strong><a href='https://vrst.acm.org/vrst2026/'>VRST 2026</a></strong>.",
		"contentJapanese": "胡が<strong><a href='https://vrst.acm.org/vrst2026/'>VRST 2026</a></strong>の<strong>Student Volunteer Chair</strong>を務めています。",
		"photos": [
			{
				"src": "/images/news/riec.jpg",
				"caption": "VRST 2026 venue at the Research Institute of Electrical Communication, Tohoku University",
				"ja": "VRST 2026の会場となった東北大学電気通信研究所",
				"credit": {
					"author": "ACM VRST 2026",
					"source": "https://vrst.acm.org/vrst2026/venue-access/"
				}
			}
		],
		"cover": "/images/news/vrst2026.png"
	},
	{
		"slug": "first-students",
		"category": "Lab",
		"title": "Three students join AID Lab",
		"ja": "学生3名が研究室に配属",
		"label": "Welcome",
		"portraits": [
			"/images/members/shiita_iwai.jpg",
			"/images/members/takeshi_suzuki.jpg",
			"/images/members/nozomi_yokota.jpg"
		],
		"date": "2026.04",
		"content": "Shiita Iwai, Takeshi Suzuki and Nozomi Yokota joined AID Lab as fourth-year students. <a href=\"/members#students\">Meet the students and explore their research</a>.",
		"contentJapanese": "学部4年生の岩井椎汰さん、鈴木毅さん、横田望さんがAID Labに配属されました。<a href=\"/members#students\">学生と研究テーマの紹介はこちら</a>。"
	},
	{
		"slug": "michael-arrival",
		"category": "Lab",
		"title": "Michael Rauscher joins us from TU Graz",
		"ja": "グラーツ工科大学から訪問学生を受け入れ",
		"label": "TU Graz",
		"date": "2026.04",
		"content": "Michael Rauscher from the <a href='https://ivc.tugraz.at/research-teams/team-kalkofen/'>Kalkofen Team at TU Graz</a> joined the <strong>AID Lab</strong> as a visiting student.",
		"contentJapanese": "<a href='https://ivc.tugraz.at/research-teams/team-kalkofen/'>TU GrazのKalkofen Team</a>からMichael Rauscherを訪問学生として<strong>AID Lab</strong>に受け入れました。",
		"portraits": [
			"/images/members/michael_rauscher.JPG"
		]
	},
	{
		"slug": "aid-lab",
		"category": "Lab",
		"title": "AID Lab opens at Shibaura",
		"ja": "芝浦工業大学で研究室を開設",
		"label": "AID Lab",
		"date": "2026.04",
		"content": "Hu started her position as Assistant Professor at <a href='https://www.shibaura-it.ac.jp/en/'>Shibaura Institute of Technology, Japan</a>, where she leads the <strong>Augmented Imaging and Displays (AID) Lab</strong>.",
		"contentJapanese": "胡が<a href='https://www.shibaura-it.ac.jp/'>芝浦工業大学</a>助教に着任し，<strong>Augmented Imaging and Displays (AID) Lab</strong>を主宰します。",
		"photos": [
			{
				"src": "/images/news/aid-lab-door.jpg",
				"portrait": true,
				"caption": "The sign outside AID Lab, Room 9423-1",
				"ja": "胡研究室（9423-1室）の室名板"
			},
			{
				"src": "/images/news/omiya.jpg",
				"caption": "Omiya Campus, Shibaura Institute of Technology",
				"ja": "芝浦工業大学 大宮キャンパス",
				"credit": {
					"author": "銚電神",
					"source": "https://commons.wikimedia.org/wiki/File:Shibaura_Institute_of_Technology_Campus_of_Omiya.JPG",
					"license": "CC BY-SA 3.0",
					"licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
					"resized": true
				}
			}
		]
	},
	{
		"slug": "ismar-ipc",
		"category": "Service",
		"title": "Hu joins the IEEE ISMAR 2026 program committee",
		"ja": "胡がIEEE ISMAR 2026の国際プログラム委員に就任",
		"label": "ISMAR 2026",
		"date": "2026.02",
		"content": "Hu was invited to serve on the <strong>International Program Committee</strong> for <strong>IEEE ISMAR 2026</strong>.",
		"contentJapanese": "胡が<strong>IEEE ISMAR 2026</strong>の<strong>International Program Committee</strong>に招待されました。",
		"photos": [
			{
				"src": "/images/news/ismar2026.png",
				"caption": "IEEE ISMAR 2026 logo",
				"ja": "IEEE ISMAR 2026のロゴ",
				"credit": {
					"author": "IEEE ISMAR 2026",
					"source": "https://www.ieeeismar.net/2026/visual-identity/"
				}
			}
		],
		"logo": true
	},
	{
		"slug": "mask-balancing",
		"project": "mask-balancing",
		"category": "Publication",
		"title": "Mask Balancing accepted by IEEE TVCG",
		"ja": "Mask Balancing が IEEE TVCG に採択",
		"label": "IEEE TVCG",
		"date": "2026.01",
		"content": "Our paper <a href='/projects/mask-balancing'>Mask Balancing: Perception-Driven Dynamic Visibility Enhancement for Occlusion-Capable Optical See-Through Head-Mounted Displays</a> has been accepted by <strong>TVCG</strong>.",
		"contentJapanese": "論文<a href='/projects/mask-balancing'>Mask Balancing: Perception-Driven Dynamic Visibility Enhancement for Occlusion-Capable Optical See-Through Head-Mounted Displays</a>が<strong>TVCG</strong>に採択されました。"
	},
	{
		"slug": "ismar-2025",
		"category": "Conference",
		"title": "Hu presents X-Mask at IEEE ISMAR 2025",
		"ja": "胡がIEEE ISMAR 2025でX-Maskを発表",
		"label": "IEEE ISMAR 2025",
		"date": "2025.10",
		"content": "Hu presented <a href=\"/projects/x-mask\">X-Mask: Improving Soft-Edge Occlusion in Optical See-Through Displays with Cross-Shaped Pinholes</a> at <a href=\"https://www.ieeeismar.net/2025/\">IEEE ISMAR 2025</a> in Daejeon, South Korea.",
		"contentJapanese": "韓国・大田（テジョン）で開催された<a href=\"https://www.ieeeismar.net/2025/\">IEEE ISMAR 2025</a>で、胡が十字形のピンホールを用いて光学シースルーディスプレイの遮蔽表現を改善する手法「<a href=\"/projects/x-mask\">X-Mask</a>」を発表しました。",
		"photos": [
			{
				"src": "/images/news/ismar-2025-talk.jpg",
				"caption": "Hu presenting X-Mask at IEEE ISMAR 2025",
				"ja": "X-Maskを発表する胡"
			},
			{
				"src": "/images/news/ismar-2025-group.jpg",
				"caption": "With fellow attendees at the ISMAR 2025 photo booth",
				"ja": "ISMAR 2025のフォトブースで参加者の皆さんと"
			}
		]
	},
	{
		"slug": "vr-ipc",
		"category": "Service",
		"title": "Hu joins the IEEE VR 2026 program committee",
		"ja": "胡がIEEE VR 2026の国際プログラム委員に就任",
		"label": "IEEE VR 2026",
		"date": "2025.08",
		"content": "Hu was invited to serve on the <strong>International Program Committee</strong> for <strong>IEEE VR 2026</strong>.",
		"contentJapanese": "胡が<strong>IEEE VR 2026</strong>の<strong>International Program Committee</strong>に招待されました。",
		"photos": [
			{
				"src": "/images/news/vr2026.png",
				"caption": "IEEE VR 2026 logo",
				"ja": "IEEE VR 2026のロゴ",
				"credit": {
					"author": "IEEE VR 2026",
					"source": "https://ieeevr.org/2026/resources/logos/"
				}
			}
		],
		"logo": true
	},
	{
		"slug": "x-mask",
		"project": "x-mask",
		"category": "Publication",
		"title": "X-Mask accepted at IEEE ISMAR 2025",
		"ja": "X-Mask が IEEE ISMAR 2025 に採択",
		"label": "ISMAR 2025",
		"date": "2025.07",
		"content": "Our paper <a href='/projects/x-mask'> X-Mask: Improving Soft-Edge Occlusion in Optical See-Through Displays with Cross-Shaped Pinholes</a> has been accepted by <strong>IEEE ISMAR 2025</strong>.",
		"contentJapanese": "論文<a href='/projects/x-mask'> X-Mask: Improving Soft-Edge Occlusion in Optical See-Through Displays with Cross-Shaped Pinholes</a>が<strong>IEEE ISMAR 2025</strong>に採択されました。"
	},
	{
		"slug": "vr-2025",
		"category": "Conference",
		"title": "Hu presents our TVCG paper at IEEE VR 2025",
		"ja": "胡がIEEE VR 2025でTVCG論文を発表",
		"label": "IEEE VR 2025",
		"date": "2025.03",
		"content": "Hu presented our IEEE TVCG paper <a href=\"/projects/soft-edge-occlusion\">Perception-Driven Soft-Edge Occlusion for Optical See-Through Head-Mounted Displays</a> at <a href=\"https://ieeevr.org/2025/\">IEEE VR 2025</a> in Saint-Malo, France.",
		"contentJapanese": "フランスのサン・マロで開催された<a href=\"https://ieeevr.org/2025/\">IEEE VR 2025</a>で、胡が光学シースルー型ヘッドマウントディスプレイの遮蔽表現に関する<a href=\"/projects/soft-edge-occlusion\">IEEE TVCG掲載論文</a>を発表しました。",
		"photos": [
			{
				"src": "/images/news/ieee-vr-2025-talk.jpg",
				"caption": "Hu presenting the paper at IEEE VR 2025",
				"ja": "IEEE VR 2025で発表する胡"
			},
			{
				"src": "/images/news/ieee-vr-2025-audience.jpg",
				"caption": "The audience during the session",
				"ja": "発表セッションの様子"
			},
			{
				"src": "/images/news/ieee-vr-2025-discussion.jpg",
				"portrait": true,
				"caption": "Discussing the research with a fellow conference participant",
				"ja": "会場でほかの研究者と意見交換"
			},
			{
				"src": "/images/news/ieee-vr-2025-ghost-hunt.jpg",
				"caption": "Hu tied for first place in the Saint-Malo Octopus Ghost Hunt, the conference treasure hunt.",
				"ja": "大会の交流イベントとして行われた宝探しゲーム「Saint-Malo Octopus Ghost Hunt」で、胡が同率1位になりました。"
			}
		],
		"cover": "/images/news/ieee-vr-2025-talk-cover.jpg"
	},
	{
		"slug": "soft-edge",
		"project": "soft-edge-occlusion",
		"category": "Publication",
		"title": "Soft-edge occlusion paper accepted by IEEE TVCG",
		"ja": "遮蔽表現に関する論文が IEEE TVCG に採択",
		"label": "IEEE TVCG",
		"date": "2024.08",
		"content": "Our paper <a href='/projects/soft-edge-occlusion'> Perception-Driven Soft-Edge Occlusion for Optical See-Through Head-Mounted Displays</a> has been accepted by <strong>TVCG</strong>.",
		"contentJapanese": "論文<a href='/projects/soft-edge-occlusion'> Perception-Driven Soft-Edge Occlusion for Optical See-Through Head-Mounted Displays</a>が<strong>TVCG</strong>に採択されました。"
	},
	{
		"slug": "graz",
		"category": "Lab",
		"title": "Hu begins a postdoc in Graz",
		"ja": "胡がグラーツ工科大学に着任",
		"label": "TU Graz",
		"date": "2024.05",
		"content": "Hu joined the Institute for Computer Graphics and Vision (ICG) at Graz University of Technology as a postdoctoral researcher. The institute is now called the <a href=\"https://ivc.tugraz.at/\">Institute of Visual Computing (IVC)</a>.",
		"contentJapanese": "胡がグラーツ工科大学のInstitute for Computer Graphics and Vision（ICG、現<a href=\"https://ivc.tugraz.at/\">Institute of Visual Computing（IVC）</a>）に博士研究員として着任しました。",
		"photos": [
			{
				"src": "/images/news/tu-graz-flags.jpg",
				"caption": "University flags on the Inffeldgasse campus at TU Graz",
				"ja": "グラーツ工科大学のInffeldgasseキャンパスに掲げられた旗"
			}
		]
	},
	{
		"slug": "care",
		"category": "Lab",
		"title": "Hu joins CARE Lab as an instructor",
		"ja": "胡が委託教員に就任",
		"label": "CARE Lab",
		"date": "2024.04",
		"content": "Hu started to serve as a <strong>commissioned instructor</strong> at <strong>CARE Lab</strong>.",
		"contentJapanese": "胡が<strong>CARE Lab</strong>の<strong>委託教員</strong>に着任しました。",
		"photos": [
			{
				"src": "/images/news/naist-is.jpg",
				"caption": "Information Science building at NAIST",
				"ja": "奈良先端科学技術大学院大学 情報科学棟",
				"credit": {
					"author": "Helito",
					"source": "https://commons.wikimedia.org/wiki/File:NAIST_information_science_building.jpg",
					"license": "CC BY-SA 4.0",
					"licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
					"resized": true
				}
			}
		]
	},
	{
		"slug": "phd",
		"category": "Lab",
		"title": "Hu earns her PhD in Engineering",
		"ja": "胡が博士（工学）を取得",
		"label": "NAIST",
		"date": "2024.03",
		"content": "Hu graduated with a <strong>Ph.D. in Engineering</strong> from <strong>Nara Institute of Science and Technology</strong>.",
		"contentJapanese": "胡が<strong>奈良先端科学技術大学院大学</strong>で<strong>博士（工学）</strong>の学位を取得しました。",
		"photos": [
			{
				"src": "/images/news/naist-main-gate.png",
				"caption": "Main gate of Nara Institute of Science and Technology (NAIST)",
				"ja": "奈良先端科学技術大学院大学（NAIST）の正門"
			}
		]
	}
];

/** @type {(Story & { photos: NewsPhoto[] })[]} */
export const news = stories.map(story => {
	const project = projects.find(item => item.id === story.project)?.project;
	return {
		...story,
		cover: story.cover || story.photos?.[0]?.src || project?.thumbnail,
		photos: story.photos || (project ? [{
			src: project.thumbnail, caption: project.shortTitle, ja: story.ja
		}] : [])
	};
});
