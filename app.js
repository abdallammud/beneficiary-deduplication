// WFP Beneficiary Delivery Cycle Dashboard Logic
document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. EMBEDDED CSV FALLBACK (Somali Beneficiary Dataset)
    // ----------------------------------------------------
    const EMBEDDED_CSV_DATA = `ID,name,area,enrolment_date,delivery_date,status
1,Abdi Farah,Mogadishu,2025-01-15,2025-02-20,delivered
2,Fartun Hassan,Hargeisa,2025-01-18,2025-02-22,delivered
3,Mohamed Ali,Garowe,2025-01-20,,pending
4,Amina Osman,Kismayo,2025-01-22,2025-02-10,overdue
5,Hassan Omar,Baidoa,2025-01-25,2025-03-01,delivered
6,Khadra Ahmed,Mogadishu,2025-02-01,2025-03-05,delivered
7,Khadra Ahmed,Mogadishu,2025-02-01,2025-03-05,delivered
8,Yusuf Jama,Bosaso,2025-02-03,,pending
9,Sahra Nuur,Beledweyne,2025-02-05,2025-01-20,overdue
10,Ismail Guelleh,Galkacyo,2025-02-10,2025-03-12,delivered
11,Deqo Barre,Mogadishu,2025-02-12,,pending
12,Ali Warsame,Hargeisa,2025-02-15,2025-03-20,delivered
13,Halima Sadia,Garowe,2025-02-18,2025-03-22,delivered
14,Omar Mohamud,Kismayo,2025-02-20,,pending
15,Yasmin Dahir,Baidoa,2025-02-22,2025-03-15,overdue
16,Mustafe Aden,Mogadishu,2025-02-25,2025-04-01,delivered
17,Ayan Mohamed,Bosaso,2025-03-01,2025-04-05,delivered
18,Ahmed Yassin,Beledweyne,2025-03-03,,pending
19,Faisa Abdi,Galkacyo,2025-03-05,2025-02-15,overdue
20,Ibrahim Hassan,Mogadishu,2025-03-10,2025-04-12,delivered
21,Abdi Farah,Mogadishu,2025-01-15,2025-02-20,delivered
22,Faduma Awil,Hargeisa,2025-03-12,,pending
23,Said Nuur,Garowe,2025-03-15,2025-04-20,delivered
24,Leyla Muse,Kismayo,2025-03-18,2025-04-22,delivered
25,Mohamud Abdirahman,Baidoa,2025-03-20,,pending
26,Hodan Isse,Mogadishu,2025-03-22,2025-04-10,overdue
27,Warsame Dibad,Bosaso,2025-03-25,2025-05-01,delivered
28,Idil Duale,Beledweyne,2025-04-01,2025-05-05,delivered
29,Cabdiweli Sheikh,Galkacyo,2025-04-03,,pending
30,Nimo Jama,Mogadishu,2025-04-05,2025-03-20,overdue
31,Abdirizak Jiifi,Hargeisa,2025-04-10,2025-05-12,delivered
32,Suad Warsame,Garowe,2025-04-12,,pending
33,Mubarak Yusuf,Kismayo,2025-04-15,2025-05-20,delivered
34,Zamzam Abdi,Baidoa,2025-04-18,2025-05-22,delivered
35,Liban Dahir,Mogadishu,2025-04-20,,pending
36,Farhiya Omar,Bosaso,2025-04-22,2025-05-15,overdue
37,Anas Ahmed,Beledweyne,2025-04-25,2025-06-01,delivered
38,Zahra Hassan,Galkacyo,2025-05-01,2025-06-05,delivered
39,Hamse Ali,Mogadishu,2025-05-03,,pending
40,Bilan Osman,Hargeisa,2025-05-05,2025-04-15,overdue
41,Barkhad Abdi,Garowe,2025-05-10,2025-06-12,delivered
42,Hibo Nuur,Kismayo,2025-05-12,,pending
43,Mustaf Mohamed,Baidoa,2025-05-15,2025-06-20,delivered
44,Nasteha Isse,Mogadishu,2025-05-18,2025-06-22,delivered
45,Sakariye Gedi,Bosaso,2025-05-20,,pending
46,Shukri Aden,Beledweyne,2025-05-22,2025-06-15,overdue
47,Khadar Dahir,Galkacyo,2025-05-25,2025-07-01,delivered
48,Asma Jama,Mogadishu,2025-06-01,2025-07-05,delivered
49,Yaxye Ali,Hargeisa,2025-06-03,,pending
50,Hawa Osman,Garowe,2025-06-05,2025-05-20,overdue
51,Ayaanle Hassan,Kismayo,2025-06-10,2025-07-12,delivered
52,Rowda Ahmed,Baidoa,2025-06-12,,pending
53,Ridwan Mohamed,Mogadishu,2025-06-15,2025-07-20,delivered
54,Maryan Abdi,Bosaso,2025-06-18,2025-07-22,delivered
55,Guled Isse,Beledweyne,2025-06-20,,pending
56,Nimco Nuur,Galkacyo,2025-06-22,2025-07-15,overdue
57,Khaalid Dahir,Mogadishu,2025-06-25,2025-08-01,delivered
58,Ikran Jama,Hargeisa,2025-07-01,2025-08-05,delivered
59,Jibril Ali,Garowe,2025-07-03,,pending
60,Hana Osman,Kismayo,2025-07-05,2025-06-20,overdue
61,Cabdi Farah,Mogadishu,2025-01-15,2025-02-20,delivered
62,Fartun Hassan,Hargeisa,2025-01-18,2025-02-22,delivered
63,Mohamed Ali,Garowe,2025-01-20,,pending
64,Amina Osman,Kismayo,2025-01-22,2025-02-10,overdue
65,Hassan Omar,Baidoa,2025-01-25,2025-03-01,delivered
66,Khadra Ahmed,Mogadishu,2025-02-01,2025-03-05,delivered
67,Yusuf Jama,Bosaso,2025-02-03,,pending
68,Sahra Nuur,Beledweyne,2025-02-05,2025-01-20,overdue
69,Ismail Guelleh,Galkacyo,2025-02-10,2025-03-12,delivered
70,Deqo Barre,Mogadishu,2025-02-12,,pending
71,Ali Warsame,Hargeisa,2025-02-15,2025-03-20,delivered
72,Halima Sadia,Garowe,2025-02-18,2025-03-22,delivered
73,Omar Mohamud,Kismayo,2025-02-20,,pending
74,Yasmin Dahir,Baidoa,2025-02-22,2025-03-15,overdue
75,Mustafe Aden,Mogadishu,2025-02-25,2025-04-01,delivered
76,Ayan Mohamed,Bosaso,2025-03-01,2025-04-05,delivered
77,Ahmed Yassin,Beledweyne,2025-03-03,,pending
78,Faisa Abdi,Galkacyo,2025-03-05,2025-02-15,overdue
79,Ibrahim Hassan,Mogadishu,2025-03-10,2025-04-12,delivered
80,Faduma Awil,Hargeisa,2025-03-12,,pending
81,Said Nuur,Garowe,2025-03-15,2025-04-20,delivered
82,Leyla Muse,Kismayo,2025-03-18,2025-04-22,delivered
83,Mohamud Abdirahman,Baidoa,2025-03-20,,pending
84,Hodan Isse,Mogadishu,2025-03-22,2025-04-10,overdue
85,Warsame Dibad,Bosaso,2025-03-25,2025-05-01,delivered
86,Idil Duale,Beledweyne,2025-04-01,2025-05-05,delivered
87,Cabdiweli Sheikh,Galkacyo,2025-04-03,,pending
88,Nimo Jama,Mogadishu,2025-04-05,2025-03-20,overdue
89,Abdirizak Jiifi,Hargeisa,2025-04-10,2025-05-12,delivered
90,Suad Warsame,Garowe,2025-04-12,,pending
91,Mubarak Yusuf,Kismayo,2025-04-15,2025-05-20,delivered
92,Zamzam Abdi,Baidoa,2025-04-18,2025-05-22,delivered
93,Liban Dahir,Mogadishu,2025-04-20,,pending
94,Farhiya Omar,Bosaso,2025-04-22,2025-05-15,overdue
95,Anas Ahmed,Beledweyne,2025-04-25,2025-06-01,delivered
96,Zahra Hassan,Galkacyo,2025-05-01,2025-06-05,delivered
97,Hamse Ali,Mogadishu,2025-05-03,,pending
98,Bilan Osman,Hargeisa,2025-05-05,2025-04-15,overdue
99,Barkhad Abdi,Garowe,2025-05-10,2025-06-12,delivered
100,Hibo Nuur,Kismayo,2025-05-12,,pending
101,Mustaf Mohamed,Baidoa,2025-05-15,2025-06-20,delivered
102,Nasteha Isse,Mogadishu,2025-05-18,2025-06-22,delivered
103,Sakariye Gedi,Bosaso,2025-05-20,,pending
104,Shukri Aden,Beledweyne,2025-05-22,2025-06-15,overdue
105,Khadar Dahir,Galkacyo,2025-05-25,2025-07-01,delivered
106,Asma Jama,Mogadishu,2025-06-01,2025-07-05,delivered
107,Yaxye Ali,Hargeisa,2025-06-03,,pending
108,Hawa Osman,Garowe,2025-06-05,2025-05-20,overdue
109,Ayaanle Hassan,Kismayo,2025-06-10,2025-07-12,delivered
110,Rowda Ahmed,Baidoa,2025-06-12,,pending
111,Ridwan Mohamed,Mogadishu,2025-06-15,2025-07-20,delivered
112,Maryan Abdi,Bosaso,2025-06-18,2025-07-22,delivered
113,Guled Isse,Beledweyne,2025-06-20,,pending
114,Nimco Nuur,Galkacyo,2025-06-22,2025-07-15,overdue
115,Khaalid Dahir,Mogadishu,2025-06-25,2025-08-01,delivered
116,Ikran Jama,Hargeisa,2025-07-01,2025-08-05,delivered
117,Jibril Ali,Garowe,2025-07-03,,pending
118,Hana Osman,Kismayo,2025-07-05,2025-06-20,overdue
119,Abdi Farah,Mogadishu,2025-01-15,2025-02-20,delivered
120,Fartun Hassan,Hargeisa,2025-01-18,2025-02-22,delivered
121,Mohamed Ali,Garowe,2025-01-20,,pending
122,Amina Osman,Kismayo,2025-01-22,2025-02-10,overdue
123,Hassan Omar,Baidoa,2025-01-25,2025-03-01,delivered
124,Khadra Ahmed,Mogadishu,2025-02-01,2025-03-05,delivered
125,Yusuf Jama,Bosaso,2025-02-03,,pending
126,Sahra Nuur,Beledweyne,2025-02-05,2025-01-20,overdue
127,Ismail Guelleh,Galkacyo,2025-02-10,2025-03-12,delivered
128,Deqo Barre,Mogadishu,2025-02-12,,pending
129,Ali Warsame,Hargeisa,2025-02-15,2025-03-20,delivered
130,Halima Sadia,Garowe,2025-02-18,2025-03-22,delivered
131,Omar Mohamud,Kismayo,2025-02-20,,pending
132,Yasmin Dahir,Baidoa,2025-02-22,2025-03-15,overdue
133,Mustafe Aden,Mogadishu,2025-02-25,2025-04-01,delivered
134,Ayan Mohamed,Bosaso,2025-03-01,2025-04-05,delivered
135,Ahmed Yassin,Beledweyne,2025-03-03,,pending
136,Faisa Abdi,Galkacyo,2025-03-05,2025-02-15,overdue
137,Ibrahim Hassan,Mogadishu,2025-03-10,2025-04-12,delivered
138,Faduma Awil,Hargeisa,2025-03-12,,pending
139,Said Nuur,Garowe,2025-03-15,2025-04-20,delivered
140,Leyla Muse,Kismayo,2025-03-18,2025-04-22,delivered
141,Mohamud Abdirahman,Baidoa,2025-03-20,,pending
142,Hodan Isse,Mogadishu,2025-03-22,2025-04-10,overdue
143,Warsame Dibad,Bosaso,2025-03-25,2025-05-01,delivered
144,Idil Duale,Beledweyne,2025-04-01,2025-05-05,delivered
145,Cabdiweli Sheikh,Galkacyo,2025-04-03,,pending
146,Nimo Jama,Mogadishu,2025-04-05,2025-03-20,overdue
147,Abdirizak Jiifi,Hargeisa,2025-04-10,2025-05-12,delivered
148,Suad Warsame,Garowe,2025-04-12,,pending
149,Mubarak Yusuf,Kismayo,2025-04-15,2025-05-20,delivered
150,Zamzam Abdi,Baidoa,2025-04-18,2025-05-22,delivered
151,Liban Dahir,Mogadishu,2025-04-20,,pending
152,Farhiya Omar,Bosaso,2025-04-22,2025-05-15,overdue
153,Anas Ahmed,Beledweyne,2025-04-25,2025-06-01,delivered
154,Zahra Hassan,Galkacyo,2025-05-01,2025-06-05,delivered
155,Hamse Ali,Mogadishu,2025-05-03,,pending
156,Bilan Osman,Hargeisa,2025-05-05,2025-04-15,overdue
157,Barkhad Abdi,Garowe,2025-05-10,2025-06-12,delivered
158,Hibo Nuur,Kismayo,2025-05-12,,pending
159,Mustaf Mohamed,Baidoa,2025-05-15,2025-06-20,delivered
160,Nasteha Isse,Mogadishu,2025-05-18,2025-06-22,delivered
161,Sakariye Gedi,Bosaso,2025-05-20,,pending
162,Shukri Aden,Beledweyne,2025-05-22,2025-06-15,overdue
163,Khadar Dahir,Galkacyo,2025-05-25,2025-07-01,delivered
164,Asma Jama,Mogadishu,2025-06-01,2025-07-05,delivered
165,Yaxye Ali,Hargeisa,2025-06-03,,pending
166,Hawa Osman,Garowe,2025-06-05,2025-05-20,overdue
167,Ayaanle Hassan,Kismayo,2025-06-10,2025-07-12,delivered
168,Rowda Ahmed,Baidoa,2025-06-12,,pending
169,Ridwan Mohamed,Mogadishu,2025-06-15,2025-07-20,delivered
170,Maryan Abdi,Bosaso,2025-06-18,2025-07-22,delivered
171,Guled Isse,Beledweyne,2025-06-20,,pending
172,Nimco Nuur,Galkacyo,2025-06-22,2025-07-15,overdue
173,Khaalid Dahir,Mogadishu,2025-06-25,2025-08-01,delivered
174,Ikran Jama,Hargeisa,2025-07-01,2025-08-05,delivered
175,Jibril Ali,Garowe,2025-07-03,,pending
176,Hana Osman,Kismayo,2025-07-05,2025-06-20,overdue
177,Abdi Farah,Mogadishu,2025-01-15,2025-02-20,delivered
178,Fartun Hassan,Hargeisa,2025-01-18,2025-02-22,delivered
179,Mohamed Ali,Garowe,2025-01-20,,pending
180,Amina Osman,Kismayo,2025-01-22,2025-02-10,overdue
181,Hassan Omar,Baidoa,2025-01-25,2025-03-01,delivered
182,Khadra Ahmed,Mogadishu,2025-02-01,2025-03-05,delivered
183,Yusuf Jama,Bosaso,2025-02-03,,pending
184,Sahra Nuur,Beledweyne,2025-02-05,2025-01-20,overdue
185,Ismail Guelleh,Galkacyo,2025-02-10,2025-03-12,delivered
186,Deqo Barre,Mogadishu,2025-02-12,,pending
187,Ali Warsame,Hargeisa,2025-02-15,2025-03-20,delivered
188,Halima Sadia,Garowe,2025-02-18,2025-03-22,delivered
189,Omar Mohamud,Kismayo,2025-02-20,,pending
190,Yasmin Dahir,Baidoa,2025-02-22,2025-03-15,overdue
191,Mustafe Aden,Mogadishu,2025-02-25,2025-04-01,delivered
192,Ayan Mohamed,Bosaso,2025-03-01,2025-04-05,delivered
193,Ahmed Yassin,Beledweyne,2025-03-03,,pending
194,Faisa Abdi,Galkacyo,2025-03-05,2025-02-15,overdue
195,Ibrahim Hassan,Mogadishu,2025-03-10,2025-04-12,delivered
196,Faduma Awil,Hargeisa,2025-03-12,,pending
197,Said Nuur,Garowe,2025-03-15,2025-04-20,delivered
198,Leyla Muse,Kismayo,2025-03-18,2025-04-22,delivered
199,Mohamud Abdirahman,Baidoa,2025-03-20,,pending
200,Hodan Isse,Mogadishu,2025-03-22,2025-04-10,overdue
201,Warsame Dibad,Bosaso,2025-03-25,2025-05-01,delivered
202,Idil Duale,Beledweyne,2025-04-01,2025-05-05,delivered
203,Cabdiweli Sheikh,Galkacyo,2025-04-03,,pending
204,Nimo Jama,Mogadishu,2025-04-05,2025-03-20,overdue
205,Abdirizak Jiifi,Hargeisa,2025-04-10,2025-05-12,delivered
206,Suad Warsame,Garowe,2025-04-12,,pending
207,Mubarak Yusuf,Kismayo,2025-04-15,2025-05-20,delivered
208,Zamzam Abdi,Baidoa,2025-04-18,2025-05-22,delivered
209,Liban Dahir,Mogadishu,2025-04-20,,pending
210,Farhiya Omar,Bosaso,2025-04-22,2025-05-15,overdue
211,Anas Ahmed,Beledweyne,2025-04-25,2025-06-01,delivered
212,Zahra Hassan,Galkacyo,2025-05-01,2025-06-05,delivered
213,Hamse Ali,Mogadishu,2025-05-03,,pending
214,Bilan Osman,Hargeisa,2025-05-05,2025-04-15,overdue
215,Barkhad Abdi,Garowe,2025-05-10,2025-06-12,delivered
216,Hibo Nuur,Kismayo,2025-05-12,,pending
217,Mustaf Mohamed,Baidoa,2025-05-15,2025-06-20,delivered
218,Nasteha Isse,Mogadishu,2025-05-18,2025-06-22,delivered
219,Sakariye Gedi,Bosaso,2025-05-20,,pending
220,Shukri Aden,Beledweyne,2025-05-22,2025-06-15,overdue
221,Khadar Dahir,Galkacyo,2025-05-25,2025-07-01,delivered
222,Asma Jama,Mogadishu,2025-06-01,2025-07-05,delivered
223,Yaxye Ali,Hargeisa,2025-06-03,,pending
224,Hawa Osman,Garowe,2025-06-05,2025-05-20,overdue
225,Ayaanle Hassan,Kismayo,2025-06-10,2025-07-12,delivered
226,Rowda Ahmed,Baidoa,2025-06-12,,pending
227,Ridwan Mohamed,Mogadishu,2025-06-15,2025-07-20,delivered
228,Maryan Abdi,Bosaso,2025-06-18,2025-07-22,delivered
229,Guled Isse,Beledweyne,2025-06-20,,pending
230,Nimco Nuur,Galkacyo,2025-06-22,2025-07-15,overdue
231,Khaalid Dahir,Mogadishu,2025-06-25,2025-08-01,delivered
232,Ikran Jama,Hargeisa,2025-07-01,2025-08-05,delivered
233,Jibril Ali,Garowe,2025-07-03,,pending
234,Hana Osman,Kismayo,2025-07-05,2025-06-20,overdue
235,Abdi Farah,Mogadishu,2025-01-15,2025-02-20,delivered
236,Fartun Hassan,Hargeisa,2025-01-18,2025-02-22,delivered
237,Mohamed Ali,Garowe,2025-01-20,,pending
238,Amina Osman,Kismayo,2025-01-22,2025-02-10,overdue
239,Hassan Omar,Baidoa,2025-01-25,2025-03-01,delivered
240,Khadra Ahmed,Mogadishu,2025-02-01,2025-03-05,delivered
241,Yusuf Jama,Bosaso,2025-02-03,,pending
242,Sahra Nuur,Beledweyne,2025-02-05,2025-01-20,overdue
243,Ismail Guelleh,Galkacyo,2025-02-10,2025-03-12,delivered
244,Deqo Barre,Mogadishu,2025-02-12,,pending
245,Ali Warsame,Hargeisa,2025-02-15,2025-03-20,delivered
246,Halima Sadia,Garowe,2025-02-18,2025-03-22,delivered
247,Omar Mohamud,Kismayo,2025-02-20,,pending
248,Yasmin Dahir,Baidoa,2025-02-22,2025-03-15,overdue
249,Mustafe Aden,Mogadishu,2025-02-25,2025-04-01,delivered
250,Ayan Mohamed,Bosaso,2025-03-01,2025-04-05,delivered
251,Ahmed Yassin,Beledweyne,2025-03-03,,pending
252,Faisa Abdi,Galkacyo,2025-03-05,2025-02-15,overdue
253,Ibrahim Hassan,Mogadishu,2025-03-10,2025-04-12,delivered
254,Faduma Awil,Hargeisa,2025-03-12,,pending
255,Said Nuur,Garowe,2025-03-15,2025-04-20,delivered
256,Leyla Muse,Kismayo,2025-03-18,2025-04-22,delivered
257,Mohamud Abdirahman,Baidoa,2025-03-20,,pending
258,Hodan Isse,Mogadishu,2025-03-22,2025-04-10,overdue
259,Warsame Dibad,Bosaso,2025-03-25,2025-05-01,delivered
260,Idil Duale,Beledweyne,2025-04-01,2025-05-05,delivered
261,Cabdiweli Sheikh,Galkacyo,2025-04-03,,pending
262,Nimo Jama,Mogadishu,2025-04-05,2025-03-20,overdue
263,Abdirizak Jiifi,Hargeisa,2025-04-10,2025-05-12,delivered
264,Suad Warsame,Garowe,2025-04-12,,pending
265,Mubarak Yusuf,Kismayo,2025-04-15,2025-05-20,delivered
266,Zamzam Abdi,Baidoa,2025-04-18,2025-05-22,delivered
267,Liban Dahir,Mogadishu,2025-04-20,,pending
268,Farhiya Omar,Bosaso,2025-04-22,2025-05-15,overdue
269,Anas Ahmed,Beledweyne,2025-04-25,2025-06-01,delivered
270,Zahra Hassan,Galkacyo,2025-05-01,2025-06-05,delivered
271,Hamse Ali,Mogadishu,2025-05-03,,pending
272,Bilan Osman,Hargeisa,2025-05-05,2025-04-15,overdue
273,Barkhad Abdi,Garowe,2025-05-10,2025-06-12,delivered
274,Hibo Nuur,Kismayo,2025-05-12,,pending
275,Mustaf Mohamed,Baidoa,2025-05-15,2025-06-20,delivered
276,Nasteha Isse,Mogadishu,2025-05-18,2025-06-22,delivered
277,Sakariye Gedi,Bosaso,2025-05-20,,pending
278,Shukri Aden,Beledweyne,2025-05-22,2025-06-15,overdue
279,Khadar Dahir,Galkacyo,2025-05-25,2025-07-01,delivered
280,Asma Jama,Mogadishu,2025-06-01,2025-07-05,delivered
281,Yaxye Ali,Hargeisa,2025-06-03,,pending
282,Hawa Osman,Garowe,2025-06-05,2025-05-20,overdue
283,Ayaanle Hassan,Kismayo,2025-06-10,2025-07-12,delivered
284,Rowda Ahmed,Baidoa,2025-06-12,,pending
285,Ridwan Mohamed,Mogadishu,2025-06-15,2025-07-20,delivered
286,Maryan Abdi,Bosaso,2025-06-18,2025-07-22,delivered
287,Guled Isse,Beledweyne,2025-06-20,,pending
288,Nimco Nuur,Galkacyo,2025-06-22,2025-07-15,overdue
289,Khaalid Dahir,Mogadishu,2025-06-25,2025-08-01,delivered
290,Ikran Jama,Hargeisa,2025-07-01,2025-08-05,delivered
291,Jibril Ali,Garowe,2025-07-03,,pending
292,Hana Osman,Kismayo,2025-07-05,2025-06-20,overdue
293,Abdi Farah,Mogadishu,2025-01-15,2025-02-20,delivered
294,Fartun Hassan,Hargeisa,2025-01-18,2025-02-22,delivered
295,Mohamed Ali,Garowe,2025-01-20,,pending
296,Amina Osman,Kismayo,2025-01-22,2025-02-10,overdue
297,Hassan Omar,Baidoa,2025-01-25,2025-03-01,delivered
298,Khadra Ahmed,Mogadishu,2025-02-01,2025-03-05,delivered
299,Yusuf Jama,Bosaso,2025-02-03,,pending
300,Sahra Nuur,Beledweyne,2025-02-05,2025-01-20,overdue
301,Ismail Guelleh,Galkacyo,2025-02-10,2025-03-12,delivered
302,Deqo Barre,Mogadishu,2025-02-12,,pending`;

    // ----------------------------------------------------
    // 2. STATE VARIABLES
    // ----------------------------------------------------
    let rawRecords = [];      // Raw Parsed Records
    let records = [];         // Records with dynamic statuses
    let filteredRecords = []; // Records currently filtered (by area, search, status, etc)
    let duplicatesMap = {};   // Duplicate lookup: "name_area" -> count
    
    // UI Configuration & Filtering
    let filterArea = 'all';
    let filterStatus = 'all';
    let searchQuery = '';
    let filterDuplicatesOnly = false;
    let simulatedToday = '2025-07-15'; // Default simulation today date
    
    // Table Sorting
    let sortColumn = 'ID';
    let sortDirection = 'asc';
    
    // Table Pagination
    let currentPage = 1;
    const pageSize = 15;
    
    // Chart.js Instance
    let completionChart = null;

    // ----------------------------------------------------
    // 3. UI ELEMENT REFERENCES
    // ----------------------------------------------------
    const simulationDatePicker = document.getElementById('simulation-today-date');
    const btnResetDate = document.getElementById('btn-reset-date');
    const searchInput = document.getElementById('search-input');
    const areaFilterSelect = document.getElementById('area-filter');
    const statusFilterGroup = document.getElementById('status-filter-group');
    const showDuplicatesCheckbox = document.getElementById('show-duplicates-only');
    
    // KPIs
    const kpiTotalVal = document.getElementById('kpi-total-val');
    const kpiDeliveredVal = document.getElementById('kpi-delivered-val');
    const kpiDeliveredTrend = document.getElementById('kpi-delivered-trend');
    const kpiCompletionVal = document.getElementById('kpi-completion-val');
    const kpiCompletionBar = document.getElementById('kpi-completion-bar');
    const kpiPendingVal = document.getElementById('kpi-pending-val');
    const kpiPendingTrend = document.getElementById('kpi-pending-trend');
    const kpiOverdueVal = document.getElementById('kpi-overdue-val');
    const kpiOverdueTrend = document.getElementById('kpi-overdue-trend');
    
    // Data Tables
    const summaryTableBody = document.getElementById('summary-table-body');
    const logsTableBody = document.getElementById('logs-table-body');
    const logsTableHeader = document.getElementById('beneficiary-logs-table').querySelector('thead');
    
    // Pagination Controls
    const btnPrevPage = document.getElementById('btn-prev-page');
    const btnNextPage = document.getElementById('btn-next-page');
    const recordRangeStart = document.getElementById('record-range-start');
    const recordRangeEnd = document.getElementById('record-range-end');
    const recordTotalCount = document.getElementById('record-total-count');
    
    // Actions & Theme
    const btnUploadTrigger = document.getElementById('btn-upload-trigger');
    const csvFileInput = document.getElementById('csv-file-input');
    const themeToggleBtn = document.getElementById('theme-toggle');
    const dataStatusIndicator = document.getElementById('data-status-indicator');

    // Set initial simulation date field value
    simulationDatePicker.value = simulatedToday;

    // ----------------------------------------------------
    // 4. THEME & LOCAL STORAGE HUB
    // ----------------------------------------------------
    function initTheme() {
        const savedTheme = localStorage.getItem('wfp-theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
        
        document.documentElement.setAttribute('data-theme', theme);
    }
    
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('wfp-theme', newTheme);
        
        // Redraw chart to update grids/colors matching the theme
        if (records.length > 0) {
            updateDashboardVisuals();
        }
    }
    
    themeToggleBtn.addEventListener('click', toggleTheme);
    initTheme();

    // ----------------------------------------------------
    // 5. CSV PARSING UTILITY (RFC 4180 Compliant)
    // ----------------------------------------------------
    function parseCSV(text) {
        const lines = [];
        let row = [""];
        let inQuotes = false;
        
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            const nextChar = text[i + 1];
            
            if (char === '"') {
                if (inQuotes && nextChar === '"') {
                    row[row.length - 1] += '"';
                    i++; // skip next quote
                } else {
                    inQuotes = !inQuotes;
                }
            } else if (char === ',' && !inQuotes) {
                row.push("");
            } else if ((char === '\r' || char === '\n') && !inQuotes) {
                if (char === '\r' && nextChar === '\n') {
                    i++; // skip \n
                }
                lines.push(row);
                row = [""];
            } else {
                row[row.length - 1] += char;
            }
        }
        
        if (row.length > 1 || row[0] !== "") {
            lines.push(row);
        }
        
        if (lines.length === 0) return [];
        
        const headers = lines[0].map(h => h.trim().toLowerCase());
        const result = [];
        
        for (let i = 1; i < lines.length; i++) {
            const currentLine = lines[i];
            // Skip empty rows
            if (currentLine.length < headers.length || currentLine.every(cell => cell.trim() === '')) {
                continue;
            }
            
            const obj = {};
            for (let j = 0; j < headers.length; j++) {
                const header = headers[j];
                const value = currentLine[j] ? currentLine[j].trim() : '';
                obj[header] = value;
            }
            
            // Normalize ID, dates and names
            obj.id = parseInt(obj.id || i);
            obj.name = obj.name || 'Unnamed Beneficiary';
            obj.area = obj.area || 'Unknown';
            obj.enrolment_date = obj.enrolment_date || '';
            obj.delivery_date = obj.delivery_date || '';
            
            // Check baseline status
            obj.original_status = (obj.status || 'pending').toLowerCase();
            
            result.push(obj);
        }
        
        return result;
    }

    // ----------------------------------------------------
    // 6. INITIAL DATA LOADING
    // ----------------------------------------------------
    async function loadInitialData() {
        try {
            // Attempt to load from local file first (works under local HTTP server)
            dataStatusIndicator.textContent = "Data Source: Loading file...";
            const response = await fetch('Synthetic Beneficiary Data (Somali Names) - Synthetic Beneficiary Data (Somali Names).csv');
            if (!response.ok) throw new Error("Fetch failed");
            
            const csvText = await response.text();
            processData(csvText);
            dataStatusIndicator.textContent = "Data Source: Somali Beneficiary CSV File";
        } catch (error) {
            console.log("Fetch failed or CORS blocked. Falling back to embedded Somali dataset.", error);
            // Fallback immediately to embedded data
            processData(EMBEDDED_CSV_DATA);
            dataStatusIndicator.textContent = "Data Source: Somali Synthetic Dataset (Embedded)";
        }
    }

    function processData(csvText) {
        rawRecords = parseCSV(csvText);
        
        // Find latest date in dataset to set simulation default dynamically if simulatedToday isn't active
        let maxDate = '';
        rawRecords.forEach(r => {
            if (r.delivery_date && r.delivery_date > maxDate) maxDate = r.delivery_date;
            if (r.enrolment_date && r.enrolment_date > maxDate) maxDate = r.enrolment_date;
        });
        
        if (maxDate) {
            simulatedToday = maxDate;
            simulationDatePicker.value = maxDate;
        }

        // Build potential duplicates map
        // A potential duplicate is a beneficiary with the SAME name in the SAME area
        duplicatesMap = {};
        rawRecords.forEach(r => {
            const key = `${r.name.trim().toLowerCase()}_${r.area.trim().toLowerCase()}`;
            duplicatesMap[key] = (duplicatesMap[key] || 0) + 1;
        });

        // Initialize areas dropdown list
        const areas = [...new Set(rawRecords.map(r => r.area))].sort();
        areaFilterSelect.innerHTML = '<option value="all">All Operational Areas</option>';
        areas.forEach(area => {
            const opt = document.createElement('option');
            opt.value = area;
            opt.textContent = area;
            areaFilterSelect.appendChild(opt);
        });

        calculateOverdueAndApplyFilters();
    }

    // ----------------------------------------------------
    // 7. CORE ANALYTICAL COMPUTATIONS
    // ----------------------------------------------------
    function calculateOverdueAndApplyFilters() {
        // Flag overdue dynamically using the formula:
        // delivery_date < simulatedToday AND status !== 'delivered'
        records = rawRecords.map(r => {
            const updatedRecord = { ...r };
            
            // Check if record is potential duplicate
            const dupKey = `${r.name.trim().toLowerCase()}_${r.area.trim().toLowerCase()}`;
            updatedRecord.isDuplicate = duplicatesMap[dupKey] > 1;
            
            // Check for overdue status recalculation
            if (updatedRecord.original_status !== 'delivered' && updatedRecord.delivery_date) {
                if (updatedRecord.delivery_date < simulatedToday) {
                    updatedRecord.status = 'overdue';
                } else {
                    updatedRecord.status = 'pending';
                }
            } else if (updatedRecord.original_status !== 'delivered' && !updatedRecord.delivery_date) {
                // If it is pending and has no delivery date, we retain pending status
                updatedRecord.status = 'pending';
            } else {
                updatedRecord.status = 'delivered';
            }
            
            return updatedRecord;
        });

        applyFilters();
    }

    function applyFilters() {
        filteredRecords = records.filter(r => {
            // Area Filter
            const matchArea = filterArea === 'all' || r.area === filterArea;
            
            // Status Filter
            const matchStatus = filterStatus === 'all' || r.status === filterStatus;
            
            // Search Query
            const text = `${r.id} ${r.name} ${r.area}`.toLowerCase();
            const matchSearch = text.includes(searchQuery);
            
            // Duplicate Alerts Toggle
            const matchDuplicates = !filterDuplicatesOnly || r.isDuplicate;
            
            return matchArea && matchStatus && matchSearch && matchDuplicates;
        });

        // Apply Sorting
        sortRecords();
        
        // Reset to first page when filters change
        currentPage = 1;
        
        updateDashboardVisuals();
    }

    // Sorting Engine
    function sortRecords() {
        filteredRecords.sort((a, b) => {
            let valA = a[sortColumn.toLowerCase()];
            let valB = b[sortColumn.toLowerCase()];
            
            // Handle numeric values
            if (sortColumn === 'ID') {
                return sortDirection === 'asc' ? valA - valB : valB - valA;
            }
            
            // Handle string values (case insensitive)
            valA = String(valA).toLowerCase();
            valB = String(valB).toLowerCase();
            
            if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
            if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        });
    }

    // ----------------------------------------------------
    // 8. DASHBOARD RENDERING & VISUALIZATIONS
    // ----------------------------------------------------
    function updateDashboardVisuals() {
        // 1. Calculate and update KPIs
        updateKPIs();
        
        // 2. Render WFP Summary Ledger Table
        const areaAggregates = computeAreaAggregates();
        renderSummaryTable(areaAggregates);
        
        // 3. Render Chart.js Bar Chart
        renderChart(areaAggregates);
        
        // 4. Render Detailed logs
        renderLogsTable();
    }

    function updateKPIs() {
        // Calculate based on ALL records matching current filters (or global view)
        // Note: Operational KPIs reflect the current filters so WFP managers can drill down
        const total = filteredRecords.length;
        const delivered = filteredRecords.filter(r => r.status === 'delivered').length;
        const pending = filteredRecords.filter(r => r.status === 'pending').length;
        const overdue = filteredRecords.filter(r => r.status === 'overdue').length;
        
        const completionRate = total > 0 ? Math.round((delivered / total) * 100) : 0;
        
        kpiTotalVal.textContent = total.toLocaleString();
        kpiDeliveredVal.textContent = delivered.toLocaleString();
        kpiDeliveredTrend.textContent = `${completionRate}% of total registrations`;
        
        kpiCompletionVal.textContent = `${completionRate}%`;
        kpiCompletionBar.style.width = `${completionRate}%`;
        
        kpiPendingVal.textContent = pending.toLocaleString();
        kpiPendingTrend.textContent = `Awaiting delivery`;
        
        kpiOverdueVal.textContent = overdue.toLocaleString();
        kpiOverdueTrend.textContent = overdue > 0 ? `${overdue} deliveries delayed` : 'Logistics on schedule';
        
        // Highlight overdue KPI card if overdue counts exist
        const overdueCard = document.getElementById('kpi-overdue-card');
        if (overdue > 0) {
            overdueCard.classList.add('glowing-warning');
        } else {
            overdueCard.classList.remove('glowing-warning');
        }
    }

    function computeAreaAggregates() {
        // Compute aggregates by Area based on ALL current records (not filtered by status/search, so the aggregate remains true per area)
        // To preserve area aggregations even when searching or status filtering is active,
        // we aggregate from the base 'records' array but respect the 'filterArea' if selected.
        const baseData = records;
        const areaMap = {};
        
        baseData.forEach(r => {
            if (filterArea !== 'all' && r.area !== filterArea) return;
            
            if (!areaMap[r.area]) {
                areaMap[r.area] = {
                    area: r.area,
                    total: 0,
                    delivered: 0,
                    pending: 0,
                    overdue: 0
                };
            }
            
            areaMap[r.area].total++;
            if (r.status === 'delivered') areaMap[r.area].delivered++;
            else if (r.status === 'pending') areaMap[r.area].pending++;
            else if (r.status === 'overdue') areaMap[r.area].overdue++;
        });

        return Object.values(areaMap).map(agg => {
            agg.completionRate = agg.total > 0 ? parseFloat(((agg.delivered / agg.total) * 100).toFixed(1)) : 0;
            return agg;
        }).sort((a, b) => b.completionRate - a.completionRate); // Sort by completion rate descending
    }

    function renderSummaryTable(areaAggregates) {
        summaryTableBody.innerHTML = '';
        
        if (areaAggregates.length === 0) {
            summaryTableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">No records found matching filters.</td></tr>`;
            return;
        }

        areaAggregates.forEach(agg => {
            const tr = document.createElement('tr');
            
            // Build progressive completion mini progress bar colors
            let barColor = 'var(--accent-rose)';
            if (agg.completionRate >= 80) barColor = 'var(--accent-emerald)';
            else if (agg.completionRate >= 50) barColor = 'var(--accent-blue)';
            else if (agg.completionRate >= 30) barColor = 'var(--accent-amber)';

            tr.innerHTML = `
                <td><strong>${agg.area}</strong></td>
                <td>${agg.total.toLocaleString()}</td>
                <td><span style="color: var(--accent-emerald); font-weight: 500;">${agg.delivered.toLocaleString()}</span></td>
                <td><span style="color: var(--accent-blue); font-weight: 500;">${agg.pending.toLocaleString()}</span></td>
                <td><span style="color: var(--accent-rose); font-weight: 500;">${agg.overdue.toLocaleString()}</span></td>
                <td>
                    <div class="completion-cell-wrapper">
                        <span class="completion-percentage-text" style="color: ${barColor}">${agg.completionRate}%</span>
                        <div class="mini-progress-track">
                            <div class="mini-progress-fill" style="width: ${agg.completionRate}%; background-color: ${barColor}"></div>
                        </div>
                    </div>
                </td>
            `;
            summaryTableBody.appendChild(tr);
        });
    }

    function renderChart(areaAggregates) {
        if (completionChart) {
            completionChart.destroy();
        }

        const canvas = document.getElementById('completion-bar-chart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        // Prepare data labels and values
        const labels = areaAggregates.map(agg => agg.area);
        const completionRates = areaAggregates.map(agg => agg.completionRate);
        const deliveredCounts = areaAggregates.map(agg => agg.delivered);
        const totalCounts = areaAggregates.map(agg => agg.total);
        
        // Theme-aware typography and grid line colors
        const theme = document.documentElement.getAttribute('data-theme');
        const gridColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
        const textMainColor = theme === 'dark' ? '#f8fafc' : '#1f2937';
        const textMutedColor = theme === 'dark' ? '#94a3b8' : '#6b7280';
        
        // Bar Gradient Colors (Premium UI aspect)
        const primaryGradient = ctx.createLinearGradient(0, 0, ctx.canvas.width, 0);
        if (theme === 'dark') {
            primaryGradient.addColorStop(0, 'rgba(139, 92, 246, 0.2)'); // Violet glow
            primaryGradient.addColorStop(1, 'rgba(59, 130, 246, 0.85)'); // Blue accent
        } else {
            primaryGradient.addColorStop(0, 'rgba(37, 99, 235, 0.4)');
            primaryGradient.addColorStop(1, 'rgba(37, 99, 235, 0.85)');
        }

        const borderGradient = ctx.createLinearGradient(0, 0, ctx.canvas.width, 0);
        borderGradient.addColorStop(0, 'rgba(139, 92, 246, 0.5)');
        borderGradient.addColorStop(1, 'rgba(59, 130, 246, 1)');

        completionChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Completion %',
                    data: completionRates,
                    backgroundColor: primaryGradient,
                    borderColor: borderGradient,
                    borderWidth: 1.5,
                    borderRadius: 6,
                    borderSkipped: false,
                    barThickness: 18,
                }]
            },
            options: {
                indexAxis: 'y', // Horizontal bars look premium in summaries
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                        titleColor: textMainColor,
                        titleFont: {
                            family: 'Space Grotesk',
                            weight: 'bold',
                            size: 13
                        },
                        bodyColor: textMutedColor,
                        bodyFont: {
                            family: 'Inter',
                            size: 12
                        },
                        borderColor: 'rgba(59, 130, 246, 0.2)',
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 8,
                        boxPadding: 4,
                        callbacks: {
                            label: function(context) {
                                const index = context.dataIndex;
                                return ` Completion Rate: ${completionRates[index]}% (${deliveredCounts[index]}/${totalCounts[index]} cycles)`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        max: 100,
                        grid: {
                            color: gridColor,
                            drawBorder: false
                        },
                        ticks: {
                            color: textMutedColor,
                            font: {
                                family: 'Inter',
                                size: 10
                            },
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    },
                    y: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            color: textMainColor,
                            font: {
                                family: 'Space Grotesk',
                                weight: '500',
                                size: 11
                            }
                        }
                    }
                }
            }
        });
    }

    function renderLogsTable() {
        logsTableBody.innerHTML = '';
        
        const totalCount = filteredRecords.length;
        recordTotalCount.textContent = totalCount.toLocaleString();
        
        if (totalCount === 0) {
            logsTableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary); padding: 32px 0;">No beneficiary records found matching the active filters.</td></tr>`;
            btnPrevPage.disabled = true;
            btnNextPage.disabled = true;
            recordRangeStart.textContent = '0';
            recordRangeEnd.textContent = '0';
            return;
        }

        // Calculate pages
        const maxPage = Math.ceil(totalCount / pageSize);
        if (currentPage > maxPage) currentPage = maxPage;
        if (currentPage < 1) currentPage = 1;
        
        const startIndex = (currentPage - 1) * pageSize;
        const endIndex = Math.min(startIndex + pageSize, totalCount);
        
        recordRangeStart.textContent = (startIndex + 1).toString();
        recordRangeEnd.textContent = endIndex.toString();
        
        btnPrevPage.disabled = currentPage === 1;
        btnNextPage.disabled = currentPage === maxPage;

        const pageRecords = filteredRecords.slice(startIndex, endIndex);

        pageRecords.forEach(r => {
            const tr = document.createElement('tr');
            
            // Styling flags based on overdue or duplicate status
            if (r.status === 'overdue') {
                tr.classList.add('row-overdue');
            } else if (r.isDuplicate) {
                tr.classList.add('row-duplicate');
            }
            
            // Format dates neatly
            const enrolDate = r.enrolment_date ? r.enrolment_date : 'N/A';
            const delivDate = r.delivery_date ? r.delivery_date : 'Pending Scheduling';
            
            // Badges
            const statusBadge = `<span class="badge badge-${r.status}">${r.status}</span>`;
            
            // Alerts Column
            let alertsMarkup = '';
            if (r.isDuplicate) {
                alertsMarkup += `
                    <span class="duplicate-alert" title="A beneficiary with this name is already registered in ${r.area}. Possible payout conflict!">
                        ⚠️ Potential Duplicate
                    </span>`;
            }
            if (r.status === 'overdue') {
                alertsMarkup += alertsMarkup ? ' ' : '';
                alertsMarkup += `
                    <span class="duplicate-alert" style="color: var(--accent-rose); border-color: rgba(244, 63, 94, 0.3); background-color: rgba(244, 63, 94, 0.05);" title="Delivery date passed today and aid is not delivered.">
                        🕒 Delay Alert
                    </span>`;
            }

            tr.innerHTML = `
                <td><code>#${r.id}</code></td>
                <td><strong>${r.name}</strong></td>
                <td>${r.area}</td>
                <td>${enrolDate}</td>
                <td>${delivDate}</td>
                <td>${statusBadge}</td>
                <td>${alertsMarkup || '<span style="color: var(--text-muted); font-size: 11px;">Clear</span>'}</td>
            `;
            logsTableBody.appendChild(tr);
        });
    }

    // ----------------------------------------------------
    // 9. EVENT LISTENERS AND USER INTERACTION
    // ----------------------------------------------------
    
    // Filter controls change listeners
    simulationDatePicker.addEventListener('change', (e) => {
        if (e.target.value) {
            simulatedToday = e.target.value;
            calculateOverdueAndApplyFilters();
        }
    });

    btnResetDate.addEventListener('click', () => {
        // Reset to maximum date found in rawRecords
        let maxDate = '2025-07-15';
        rawRecords.forEach(r => {
            if (r.delivery_date && r.delivery_date > maxDate) maxDate = r.delivery_date;
            if (r.enrolment_date && r.enrolment_date > maxDate) maxDate = r.enrolment_date;
        });
        
        simulatedToday = maxDate;
        simulationDatePicker.value = maxDate;
        calculateOverdueAndApplyFilters();
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        applyFilters();
    });

    areaFilterSelect.addEventListener('change', (e) => {
        filterArea = e.target.value;
        applyFilters();
    });

    // Handles active status filter button switches
    statusFilterGroup.addEventListener('click', (e) => {
        if (e.target.classList.contains('status-btn')) {
            // Deactivate old active buttons
            statusFilterGroup.querySelectorAll('.status-btn').forEach(btn => btn.classList.remove('active'));
            
            // Activate clicked
            e.target.classList.add('active');
            filterStatus = e.target.getAttribute('data-status');
            applyFilters();
        }
    });

    showDuplicatesCheckbox.addEventListener('change', (e) => {
        filterDuplicatesOnly = e.target.checked;
        applyFilters();
    });

    // Pagination Click Listeners
    btnPrevPage.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderLogsTable();
        }
    });

    btnNextPage.addEventListener('click', () => {
        const maxPage = Math.ceil(filteredRecords.length / pageSize);
        if (currentPage < maxPage) {
            currentPage++;
            renderLogsTable();
        }
    });

    // Sorting Headers Listeners
    logsTableHeader.addEventListener('click', (e) => {
        const th = e.target.closest('th.sortable');
        if (!th) return;
        
        const column = th.getAttribute('data-sort');
        
        // Adjust sort icons and states
        logsTableHeader.querySelectorAll('th.sortable').forEach(header => {
            if (header !== th) {
                header.removeAttribute('data-dir');
            }
        });

        if (sortColumn === column) {
            sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
            sortColumn = column;
            sortDirection = 'asc';
        }
        
        th.setAttribute('data-dir', sortDirection);
        applyFilters();
    });

    // Custom CSV Upload Loader
    btnUploadTrigger.addEventListener('click', () => {
        csvFileInput.click();
    });

    csvFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(evt) {
            const csvText = evt.target.result;
            try {
                processData(csvText);
                dataStatusIndicator.textContent = `Data Source: Loaded File (${file.name})`;
                alert(`Dataset "${file.name}" loaded successfully! Registered ${rawRecords.length} records.`);
            } catch (err) {
                alert("Error parsing uploaded CSV file. Make sure it follows ID, name, area, enrolment_date, delivery_date, status schema.");
                console.error(err);
            }
        };
        reader.readAsText(file);
    });

    // ----------------------------------------------------
    // 10. SYSTEM LAUNCH
    // ----------------------------------------------------
    loadInitialData();
});
