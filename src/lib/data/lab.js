import { profile } from './profile.js';

export const lab = {
	name: "Augmented Imaging and Displays (AID) Laboratory",
	shortName: "AID Lab",
	nameJapanese: "拡張イメージング・ディスプレイ研究室",
	institution: "Shibaura Institute of Technology",
	institutionJapanese: "芝浦工業大学",
	address:
		"3378570 埼玉県さいたま市見沼区深作307<br>芝浦工業大学 大宮キャンパス 9号館 9423<br><br>307 Minuma-ku, Saitama, Japan, 3378570<br>Room 9423, Building 9, Omiya Campus, Shibaura Institute of Technology",
	email: profile.email,
	description: "Our research at AID Lab spans three areas. We design displays based on the properties of human vision. We use VR and AR to expand what people can see. We investigate the mechanisms of human visual perception.",
	descriptionJapanese: "AID Labでは、人の視覚特性に基づくディスプレイ設計、VR・ARを用いた視覚拡張、そして人間の視知覚メカニズムの解明という3つのテーマに取り組んでいます。",
};

export const principalInvestigator = {
	name: profile.name,
	nameJapanese: profile.nameJapanese,
	title: "Principal Investigator",
	position: profile.position,
	positionJapanese: profile.positionJapanese,
	photo: profile.photo,
	link: "/members/xiaodan-hu"
};

export const students = [
	{
		name: "Nozomi Yokota",
		nameJapanese: "横田望",
		role: "M0",
		topic: "Visual and haptic feedback for controlling stroke width in VR drawing",
		topicJapanese: "VR描画における線幅制御を支援する視覚・触覚フィードバック",
		photo: "/images/members/nozomi_yokota.jpg"
	},
	{
		name: "Shiita Iwai",
		nameJapanese: "岩井椎汰",
		role: "B4",
		topic: "AI-assisted diminished reality",
		topicJapanese: "AIを活用した隠消現実",
		photo: "/images/members/shiita_iwai.jpg"
	},
	{
		name: "Takeshi Suzuki",
		nameJapanese: "鈴木毅",
		role: "M0",
		topic: "Fitts’ law and pointing performance in peripheral vision in VR",
		topicJapanese: "VR環境における周辺視野でのポインティングとフィッツの法則",
		photo: "/images/members/takeshi_suzuki.jpg"
	}
];

export const alumni = [
	{
		name: "Michael Rauscher",
		period: "Visiting Student / 訪問学生 · 2026.04–08",
		affiliation: "IVC, TU Graz, Austria",
		photo: "/images/members/michael_rauscher.JPG",
		link: "https://ivc.tugraz.at/research-teams/team-kalkofen/"
	}
];
