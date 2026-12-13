import type {HomeyData} from "./types";
const today = new Date();
const monday = new Date(today);
monday.setDate(today.getDate() - ((today.getDay()+6)%7));
export const dayLabels = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
export const weekDates = dayLabels.map((_,i)=>{const d=new Date(monday);d.setDate(monday.getDate()+i);return d.toISOString().slice(0,10)});
export const initialData:HomeyData = {
 familyName:"Наша семья", adults:"Взрослые",
 children:[{id:"child-1",name:"Ребёнок",birthday:"",notes:"",foods:""}],
 meals:[
  {id:"m1",day:weekDates[0],slot:"Завтрак",title:"Овсяная каша с ягодами",category:"Для всей семьи",servings:2,ingredients:"Овсяные хлопья, молоко, ягоды",notes:""},
  {id:"m2",day:weekDates[0],slot:"Обед",title:"Куриный суп с овощами",category:"Для всей семьи",servings:3,ingredients:"Курица, картофель, морковь, лук",notes:""},
  {id:"m3",day:weekDates[0],slot:"Ужин",title:"Запечённая рыба с рисом",category:"Для всей семьи",servings:2,ingredients:"Филе рыбы, рис, лимон",notes:""}
 ],
 recipes:[
  {id:"r1",title:"Овсяная каша с ягодами",category:"Завтрак",ingredients:"Овсяные хлопья — 50 г\nМолоко или вода — 200 мл\nЯгоды — 40 г",steps:"1. Довести молоко до кипения.\n2. Добавить хлопья и варить до мягкости.\n3. Подать с ягодами.",age:"Для всей семьи"},
  {id:"r2",title:"Куриный суп с овощами",category:"Обед",ingredients:"Курица — 200 г\nКартофель — 2 шт.\nМорковь — 1 шт.\nВода — 700 мл",steps:"1. Отварить курицу до готовности.\n2. Добавить овощи.\n3. Варить до мягкости.",age:"Для всей семьи"},
  {id:"r3",title:"Запечённые сырники",category:"Завтрак",ingredients:"Творог 5% — 400 г\nЯйцо — 1 шт.\nРисовая мука — 50 г\nСахар — 20 г",steps:"1. Смешать творог, яйцо, муку и сахар.\n2. Сформировать сырники.\n3. Выпекать при 180 °C около 20–25 минут.",age:"Для всей семьи"},
  {id:"r4",title:"Омлет в духовке",category:"Завтрак",ingredients:"Яйца — 3 шт.\nМолоко — 150 мл\nСливочное масло — 5 г",steps:"1. Слегка перемешать яйца с молоком.\n2. Перелить в смазанную форму.\n3. Запекать при 180 °C 20–25 минут.",age:"Для всей семьи"},
  {id:"r5",title:"Рисовая каша с тыквой",category:"Завтрак",ingredients:"Рис — 60 г\nМолоко — 200 мл\nТыква — 100 г\nВода — 100 мл",steps:"1. Нарезать тыкву и припустить до мягкости.\n2. Добавить промытый рис и воду.\n3. Влить молоко и варить до готовности риса.",age:"Для всей семьи"},
  {id:"r6",title:"Куриные тефтели",category:"Основное блюдо",ingredients:"Куриный фарш — 400 г\nРис — 40 г\nЛук — 40 г\nВода — 150 мл",steps:"1. Смешать фарш, промытый рис и мелко нарезанный лук.\n2. Сформировать тефтели.\n3. Тушить под крышкой до полной готовности.",age:"Для всей семьи"},
  {id:"r7",title:"Овощная запеканка",category:"Основное блюдо",ingredients:"Брокколи — 150 г\nЦветная капуста — 150 г\nЯйцо — 1 шт.\nНатуральный йогурт — 80 г",steps:"1. Овощи приготовить до полуготовности.\n2. Смешать яйцо с йогуртом.\n3. Залить овощи и запекать при 180 °C около 20 минут.",age:"Для всей семьи"}
 ],
 products:[
  {id:"p1",name:"Молоко 2,5%",category:"Молочные продукты",unit:"мл",amount:"1000",calories:52,protein:3,fat:2.5,carbs:4.7},
  {id:"p2",name:"Творог 5%",category:"Молочные продукты",unit:"г",amount:"500",calories:121,protein:17,fat:5,carbs:1.8},
  {id:"p3",name:"Яйца",category:"Яйца",unit:"шт.",amount:"10",calories:157,protein:13,fat:11,carbs:1.1},
  {id:"p4",name:"Овсяные хлопья",category:"Крупы и макароны",unit:"г",amount:"500",calories:366,protein:12.3,fat:6.1,carbs:66.3},
  {id:"p5",name:"Рис",category:"Крупы и макароны",unit:"г",amount:"900",calories:344,protein:6.7,fat:0.7,carbs:78.9},
  {id:"p6",name:"Гречка",category:"Крупы и макароны",unit:"г",amount:"800",calories:343,protein:13.3,fat:3.4,carbs:71.5},
  {id:"p7",name:"Куриное филе",category:"Мясо и птица",unit:"г",amount:"700",calories:120,protein:23.1,fat:1.9,carbs:0},
  {id:"p8",name:"Картофель",category:"Овощи и зелень",unit:"г",amount:"1000",calories:77,protein:2,fat:0.1,carbs:17.5},
  {id:"p9",name:"Морковь",category:"Овощи и зелень",unit:"г",amount:"500",calories:41,protein:0.9,fat:0.2,carbs:9.6},
  {id:"p10",name:"Бананы",category:"Фрукты и ягоды",unit:"г",amount:"700",calories:89,protein:1.1,fat:0.3,carbs:22.8},
  {id:"p11",name:"Яблоки",category:"Фрукты и ягоды",unit:"г",amount:"1000",calories:52,protein:0.3,fat:0.2,carbs:13.8},
  {id:"p12",name:"Оливковое масло",category:"Бакалея",unit:"мл",amount:"500",calories:884,protein:0,fat:100,carbs:0}
 ],
 shopping:[{id:"s1",name:"Молоко",amount:"1 л",checked:false,source:"Вручную"},{id:"s2",name:"Ягоды",amount:"1 упаковка",checked:false,source:"Вручную"}],
 tasks:[{id:"t1",title:"Разобрать доставку",due:weekDates[0],done:false,assignee:"Все"},{id:"t2",title:"Постирать детские вещи",due:weekDates[0],done:false,assignee:"Все"}],
 deliveries:[{id:"d1",title:"Продукты",date:weekDates[2],time:"18:00–20:00",status:"Запланирована"}]
};
