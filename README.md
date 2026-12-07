# 3D-симулятор промышленного робота

Всегда было интересно разобраться, как устроена 3D-графика в браузере и как работают промышленные роботы. Чтобы совместить эти увлечения, я решил написать собственный симулятор шестиосевого манипулятора с нуля на JavaScript. 

Этот проект — полигон для экспериментов. В нём не реализованы физические ограничения движения узлов и интерфейс, но модель наглядно демонстрирует кинематику многозвенного робота.


<img width="1608" height="764" alt="image" src="https://github.com/user-attachments/assets/d9913aa5-dc93-46e7-8cae-92375d8d7479" />



## Содержание
1. [Управление роботом](#управление-роботом)
2. [Работа с библиотекой three.js](#1-работа-с-библиотекой-threejs)
   - [1.1. Создание сцены](#11-создание-сцены)
   - [1.2. Создание модели промышленного робота](#12-создание-модели-промышленного-робота)
3. [Задание управляемого движения](#2-задание-управляемого-движения)
   - [2.1. Система пользовательского управления](#21-система-пользовательского-управления)
   - [2.2. Математическое описание движения промышленного робота](#22-математическое-описание-движения-промышленного-робота)

---

## 🎮 Как управлять
1. **Кнопки на панели:** Каждый блок в панели справа отвечает за свой сустав (Ось 1 — Основание, Ось 6 — Захват). Нажмите и удерживайте стрелку, чтобы вращать выбранный сустав. 
2. **Камера:** Зажмите левую кнопку мыши (или проведите пальцем на сенсорном экране) на свободной области, чтобы вращать камеру вокруг робота на 360 градусов.

## 🚀 Как запустить
Из-за политики безопасности браузеров (CORS) при работе с Three.js, локальные файлы лучше запускать через локальный веб-сервер.

**Способ 1: VS Code (рекомендуемый)**
1. Откройте папку с проектом в VS Code.
2. Установите расширение **Live Server**.
3. Нажмите правой кнопкой мыши на `index.html` и выберите **"Open with Live Server"**.

**Способ 2: Python**
Если у вас установлен Python, откройте терминал в папке с проектом и выполните:
```bash
python -m http.server 8000
```

## 1. Работа с библиотекой three.js

Для создания 3D-графики в JavaScript необходима соответствующая специальная библиотека three.js. Это адаптированная под язык JavaScript библиотека создана на базе библиотеки WebGL, использующейся в браузере для отображения 3D-графики, что нам и нужно. Данную библиотеку можно бесплатно установить с её официального сайта, на котором так же присутствуют мануалы по работе с ней.

### 1.1. Создание сцены

3D-мир, создающийся с помощью three.js, всегда состоит из трёх компонентов: рендер, необходимый для преобразования 3D-моделей в 2D-изображения и являющийся управляющим компонентом, непосредственно сцена, на которую добавляются объекты, и камера, положение которой задаёт точку обзора пользователя.

<img width="747" height="539" alt="1" src="https://github.com/user-attachments/assets/589c7d0e-6710-4102-9919-feac75c9088c" />

Рис.1 – Структура 3D-мира в three.js

Рассмотрим часть кода, отвечающую за создание 3D-мира.

```javascript
20  var renderer = new THREE.WebGLRenderer({canvas: canvas, antialias: true});
21  renderer.setClearColor(0x0f172a);
22  var scene = new THREE.Scene();
23  var camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 5000);
```

*   **20-21 строчки** – создание объекта рендера с включенным сглаживанием (antialias) и установка темно-синего цвета фона.
*   **22 строчка** – создание объекта сцены.
*   **23 строчка** – создание камеры.

В three.js существует несколько видов камер, здесь, как и чаще всего использована так называемая Perspective Camera, потому что она наиболее точно повторяет модель человеческого глаза. Функция `PerspectiveCamera()` определяет усечённую пирамиду, являющуюся областью обзора камеры. Это наглядно показано на рис. 2.

<img width="500" height="568" alt="3" src="https://github.com/user-attachments/assets/e6baeb64-7167-4916-b901-cbce661765a0" />

Рис.2 – Модель Perspective Camera

Аргументами являются следующие параметры:
*   **fov** – вертикальный угол обзора камеры
*   **aspect** – соотношение сторон камеры
*   **near** – расстояние до ближайшей плоскости зоны видимости камеры
*   **far** – расстояние до дальней плоскости зоны видимости камеры

Для качественной визуализации используется комбинация из четырех источников света. Это позволяет избежать абсолютно черных теней и добавляет блики на металлических поверхностях.

```javascript
// --- УЛУЧШЕННОЕ ОСВЕЩЕНИЕ ---
// 1. Базовый рассеянный свет (чтобы тени не были абсолютно черными)
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6); 
scene.add(ambientLight);

// 2. Основной направленный свет (создает объем)
const mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
mainLight.position.set(1000, 2000, 1500);
scene.add(mainLight);

// 3. Заполняющий свет (подсвечивает тени с другой стороны)
const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
fillLight.position.set(-1500, -500, -1000);
scene.add(fillLight);

// 4. Точечный свет для бликов на металле
const pointLight = new THREE.PointLight(0x60a5fa, 0.5, 5000);
pointLight.position.set(500, 500, 1000);
scene.add(pointLight);
```

Опять же, в three.js есть несколько вариантов света. В данном проекте используется комбинация `AmbientLight` (базовый свет), `DirectionalLight` (моделирует свет от солнца, создавая основные тени) и `PointLight` (светит во все стороны, создавая блики).

<img width="1305" height="780" alt="5" src="https://github.com/user-attachments/assets/f13cd5c1-75eb-4a36-95a8-d584d2e3c3dd" />

Рис.3 – Демонстрация модели света Directional Light

Аргументами функции `DirectionalLight()` являются 2 параметра света: его цвет и интенсивность. Также для размещения на сцене задаются положение источника света и точка, до которой идут лучи.

И последний штрих – создание плоскости, на которой будет размещаться модель робота. Речь идёт о создании геометрического примитива с определёнными размерами, цветом и текстурой.

*   **38 строчка** – создание геометрии для будущей плоскости

<img width="809" height="482" alt="7" src="https://github.com/user-attachments/assets/9fa35664-24ac-43a2-8263-ed8842611298" />

Рис.4 – Геометрия плоскости в three.js

Параметрами являются ширина и высота прямоугольника, определяющего плоскость, и количество сегментов вдоль каждого из направлений.

*   **39 строчка** – задание материала для будущей плоскости

Материал определяет цвет объекта и его особенности отражения света. Объекты с выбранной мною моделью материала Phong отражают свет попиксельно, что является наиболее реалистичным методом. Параметр `shininess` добавляет глянцевый блеск.

<img width="702" height="210" alt="8" src="https://github.com/user-attachments/assets/7fa3ff2f-c122-42aa-a033-d9cf4d15d271" />

Рис.5 – Разные модели материалов в three.js

*   **40-42 строчки** – непосредственно создание и размещение плоскости на сцене

### 1.2. Создание модели промышленного робота

После создания 3D-мира необходимо добавить в него сам манипулятор. Конструкция составлена из отдельных базовых объектов three.js таких как параллелепипеды и цилиндры. При этом движение каждого объекта будет задаваться отдельно, но сначала рассмотрим именно графическую составляющую.

Рассмотрим создание одного цилиндра и одного параллелепипеда.
Принципы те же, что и при создании плоскости, но геометрия более сложная. Аргументами функции `CylinderGeometry()` являются радиусы окружностей верхнего и нижнего оснований цилиндра, его высота и количество сегментов. Чем их больше, тем ближе многоугольник в основании к окружности.

*   **48 строчка** – поворот цилиндра на 90° для приведения в нужную ориентацию

<img width="810" height="543" alt="10" src="https://github.com/user-attachments/assets/b050a611-aade-4402-8872-27a898b7d7e1" />

Рис.6 – Цилиндр

Теперь рассмотрим создание параллелепипеда.

```javascript
70  const material1 = new THREE.MeshPhongMaterial({color: 0x10b981, wireframe:false, shininess: 80});
71  const cubeGeo1 = new THREE.BoxGeometry(36, 2*R1, 34);
72  const cube1 = new THREE.Mesh(cubeGeo1, material1);
73  cube1.position.set(0, 100, 0);
74  scene.add(cube1);
```

Отличие только в геометрии: она задаётся функцией `BoxGeometry()`. Ее аргументы – длина, ширина и высота параллелепипеда.

<img width="810" height="493" alt="12" src="https://github.com/user-attachments/assets/1c7a1db4-ebcc-4076-99cc-72184a095c8b" />

Рис.7 – Параллелепипед

## 2. Задание управляемого движения

### 2.1. Система пользовательского управления

В систему пользовательского управления входит управление моделью робота при помощи интерактивной панели с кнопками и управление положением камеры при помощи компьютерной мыши (или тач-скрина). 

Идея управления камерой в следующем: при движении мыши вперёд-назад изменяется угол `camTheta` между радиус-вектором положения камеры и горизонтальной плоскостью, а при движении мыши влево и вправо изменяется угол `camPhi`. Затем идёт пересчёт координат камеры в прямоугольной декартовой системе координат с учётом изменившихся углов в сферической системе координат. Для корректного определения угла поворота на 360 градусов используется функция `Math.atan2`.

<img width="545" height="595" alt="13" src="https://github.com/user-attachments/assets/8eb392c0-8c36-4fc9-9a00-ea48cae79ad5" />

Рис.8 – Сферическая система координат

Управление камерой реализовано через функции `startDrag`, `moveDrag` и `endDrag`. Слушатели событий мыши привязаны к `window`, чтобы камера не "терялась", если курсор выходит за пределы холста. Также добавлена поддержка сенсорных экранов (события `touchstart`, `touchmove`, `touchend`).

```javascript
// --- УПРАВЛЕНИЕ КАМЕРОЙ (Мышь и Тач) ---
var isDragging = false;
var prevX = 0, prevY = 0;
var camTheta = 0; // Вертикальный угол
var camPhi = 0;   // Горизонтальный угол

function startDrag(x, y) {
    isDragging = true;
    prevX = x;
    prevY = y;
    camTheta = Math.asin(camera.position.y / r);
    camPhi = Math.atan2(camera.position.x, camera.position.z);
}

function moveDrag(x, y) {
    if (!isDragging) return;

    let dx = x - prevX;
    let dy = y - prevY;

    camPhi -= dx * 0.005; 
    camTheta += dy * 0.005;

    // Ограничиваем наклон, чтобы не было переворота
    camTheta = Math.max(-Math.PI/2 + 0.05, Math.min(Math.PI/2 - 0.05, camTheta));

    // Сферические координаты
    camera.position.x = r * Math.cos(camTheta) * Math.sin(camPhi);
    camera.position.y = r * Math.sin(camTheta);
    camera.position.z = r * Math.cos(camTheta) * Math.cos(camPhi);

    camera.lookAt(0, 0, 0);

    prevX = x;
    prevY = y;
}

function endDrag() {
    isDragging = false;
}

// Мышь
canvas.addEventListener('mousedown', (e) => startDrag(e.clientX, e.clientY));
window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
window.addEventListener('mouseup', endDrag);

// Тач-скрин
canvas.addEventListener('touchstart', (e) => {
    if(e.touches.length === 1) startDrag(e.touches[0].clientX, e.touches[0].clientY);
}, {passive: false});
window.addEventListener('touchmove', (e) => {
    if(isDragging && e.touches.length === 1) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
}, {passive: false});
window.addEventListener('touchend', endDrag);
```

*   **`Math.atan2(x, z)`** – позволяет корректно определять угол направления камеры на всех 360 градусах (в отличие от старого `Math.asin`, который ограничивал обзор).
*   **Привязка к `window`** – гарантирует плавное вращение, даже если пользователь случайно вывел курсор за пределы игрового поля.

Теперь рассмотрим систему управления роботом. Работает она следующим образом: при нажатии на одну из кнопок в боковой панели (Оси 1–5) активируется возможность вращения соответствующего узла манипулятора. При нажатии кнопок Оси 6 пользователь может сжимать и разжимать захват манипулятора.

Управление реализовано через обработчики событий нажатия и отпускания кнопок (`mousedown`/`mouseup`, а также `touchstart`/`touchend` для мобильных устройств).

```javascript
// --- Управление с помощью UI-кнопок ---
const buttons = document.querySelectorAll('.btn');
const jointCards = document.querySelectorAll('.joint-card');

buttons.forEach(btn => {
    const startAction = (e) => {
        e.preventDefault(); 
        btn.classList.add('pressed');
        
        const jointNum = btn.dataset.joint;
        const axis = btn.dataset.axis;
        const speed = parseFloat(btn.dataset.speed);

        // Подсветка активного сустава в интерфейсе
        jointCards.forEach(card => {
            if(card.dataset.joint === jointNum) card.classList.add('active');
            else card.classList.remove('active');
        });

        // Выбор активного сустава
        first = jointNum === '1';
        second = jointNum === '2';
        third = jointNum === '3';
        fourth = jointNum === '4';
        fifth = jointNum === '5';
        sixth = jointNum === '6';

        // Задание скорости вращения
        if (axis === 'alpha') rotateSpeed1 = speed;
        if (axis === 'beta') rotateSpeed2 = speed;
    };

    const endAction = (e) => {
        btn.classList.remove('pressed');
        const axis = btn.dataset.axis;

        // Остановка вращения при отпускании
        if (axis === 'alpha') rotateSpeed1 = 0;
        if (axis === 'beta') rotateSpeed2 = 0;
    };

    btn.addEventListener('mousedown', startAction);
    btn.addEventListener('mouseup', endAction);
    btn.addEventListener('mouseleave', endAction);
    btn.addEventListener('touchstart', startAction, {passive: false});
    btn.addEventListener('touchend', endAction);
    btn.addEventListener('touchcancel', endAction);
});
```

Переменные `rotateSpeed1` и `rotateSpeed2` показывают, на какую величину меняются углы поворота того или иного узла, или расстояние между частями захвата. Логические переменные `first`, `second`, `third`, `fourth`, `fifth`, `sixth` характеризуют активность того или иного узла или захвата. Изначально все имеют значение `false`, присвоение значения `true` говорит о том, что будет двигаться узел с соответствующим номером.

### 2.2. Математическое описание движения промышленного робота

Завершающим этапом является математическое описание кинематики трехзвенного манипулятора с 6 степенями свободы и написание функций для реализации его движения.

Не считая сжатия и разжатия захвата, у манипулятора имеется 5 подвижных элементов, четыре из которых вращаются вокруг одной оси, а пятый, находящийся у основания, - вокруг двух.

<img width="666" height="601" alt="20" src="https://github.com/user-attachments/assets/c4486fb8-9846-406e-b7ae-3612c8f90015" />

Рис.9 – Схема манипулятора с 6 степенями свободы

Для описания кинематики манипулятора используются матрицы поворота, нужные для перехода между координатными системами звеньев и мировой системой координат, и матрицы-векторы, задающие положения центров узлов манипулятора в их собственных координатах.

У меня получились следующие матрицы поворота:

$$ T_1 = \begin{pmatrix} \sin \varphi_1 & \cos \varphi_1 \cdot \cos \theta_1 & -\cos \varphi_1 \cdot \sin \theta_1 \\ -\cos \varphi_1 & \sin \varphi_1 \cdot \cos \theta_1 & -\sin \varphi_1 \cdot \sin \theta_1 \\ 0 & \sin \theta_1 & \cos \theta_1 \end{pmatrix}, $$

$$ T_2 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos \theta_2 & -\sin \theta_2 \\ 0 & \sin \theta_2 & \cos \theta_2 \end{pmatrix}, \quad T_3 = \begin{pmatrix} \cos \omega_1 & 0 & -\sin \omega_1 \\ 0 & 1 & 0 \\ \sin \omega_1 & 0 & \cos \omega_1 \end{pmatrix}, $$

$$ T_4 = \begin{pmatrix} 1 & 0 & 0 \\ 0 & \cos \theta_3 & -\sin \theta_3 \\ 0 & \sin \theta_3 & \cos \theta_3 \end{pmatrix}, \quad T_5 = \begin{pmatrix} \cos \omega_2 & 0 & -\sin \omega_2 \\ 0 & 1 & 0 \\ \sin \omega_2 & 0 & \cos \omega_2 \end{pmatrix}, $$

где $T_i$ – матрица перехода из $i$-й СК в $(i-1)$-ю.
«Нулевая» СК – мировая система координат.

Перевод координат вектора, задающего центр узла, из $i$-й СК в $(i-1)$-ю осуществляется путём умножения матрицы поворота $T_i$ на соответствующую матрицу-вектор:

$$ \begin{pmatrix} x_{i-1} \\ y_{i-1} \\ z_{i-1} \end{pmatrix} = T_i \cdot \begin{pmatrix} x_i \\ y_i \\ z_i \end{pmatrix} \quad (1) $$

Если нужно осуществить переход из $i$-й СК в $(i-n)$-ю, то на соответствующую матрицу-вектор умножается последовательное произведение матриц поворота от $T_{i-n}$ до $T_i$:

$$ \begin{pmatrix} x_i \\ y_i \\ z_i \end{pmatrix} = T_{i-n} \cdot T_{i-n+1} \cdots T_{i-1} \cdot T_i \cdot \begin{pmatrix} x_i \\ y_i \\ z_i \end{pmatrix} \quad (2) $$

Первое, что необходимо сделать, это написать функции для операций с матрицами: сложение матриц, умножение матрицы на число и умножение двух матриц.

Теперь рассмотрим функцию `SetPosition()`, которая отвечает за позиционирование центров узлов манипулятора.

```javascript
function SetPosition() {
    C1 = MultiplyMatrix(TMatrix1, C1);
    C2 = MultiplyMatrix(TMatrix1, MultiplyMatrix(TMatrix2, C2));
    C2 = SumMatrix(multMatrixNumber(2, C1), C2);
    C3 = MultiplyMatrix(TMatrix1, MultiplyMatrix(TMatrix2, MultiplyMatrix(TMatrix3, C3)));
    C3 = SumMatrix(SumMatrix(multMatrixNumber(-2, C1), multMatrixNumber(2, C2)), C3);
    C4 = MultiplyMatrix(TMatrix1, MultiplyMatrix(TMatrix2, MultiplyMatrix(TMatrix3, MultiplyMatrix(TMatrix4, C4))));
    C4 = SumMatrix(SumMatrix(multMatrixNumber(2, C1), multMatrixNumber(-2, C2)), SumMatrix(multMatrixNumber(2, C3), C4));
    C5 = MultiplyMatrix(TMatrix1, MultiplyMatrix(TMatrix2, MultiplyMatrix(TMatrix3, MultiplyMatrix(TMatrix4, MultiplyMatrix(TMatrix5, C5)))));
    C5 = SumMatrix(SumMatrix(SumMatrix(multMatrixNumber(-2, C1), multMatrixNumber(2, C2)), SumMatrix(multMatrixNumber(-2, C3), multMatrixNumber(2, C4))), C5);
    C6 = MultiplyMatrix(TMatrix1, MultiplyMatrix(TMatrix2, MultiplyMatrix(TMatrix3, MultiplyMatrix(TMatrix4, MultiplyMatrix(TMatrix5, C6)))));
    C6 = SumMatrix(SumMatrix(SumMatrix(multMatrixNumber(-2, C1), multMatrixNumber(2, C2)), SumMatrix(multMatrixNumber(-2, C3), multMatrixNumber(2, C4))), C6);
            
    cube1.position.set(C1[0], C1[1], C1[2]);
    cube2.position.set(C2[0], C2[1], C2[2]);
    cube3.position.set(C3[0], C3[1], C3[2]);
    cube4.position.set(C4[0], C4[1], C4[2]);
    gripperL.position.set(C5[0], C5[1], C5[2]);
    gripperR.position.set(C6[0], C6[1], C6[2]);
}
```

Здесь $C_i$ – матрица-вектор центра узла $i$ в его СК, $TMatrix_i$ – матрица поворота $T_i$.

Помимо применения формулы (2) приходится делать поправку на то, что позиционировать узел нужно так, чтобы его начало совпадало с концом предшествующего узла. Это делается путём прибавления к матрице-вектору центра узла $i$ матриц-векторов центров предыдущих узлов, умноженных на 2 или -2.

*   **192-197 строчки** – установление позиций всех узлов манипулятора

Главная функция, отвечающая за движение манипулятора, - `Rotation()`.

```javascript
function Rotation(alpha, beta) {    
    let alpha_r = Math.PI * alpha / 180;
    let beta_r = Math.PI * beta / 180;
        
    TMatrix1 = [[ Math.sin(phi1), Math.cos(phi1) * Math.cos(theta1), -Math.cos(phi1) * Math.sin(theta1)],
                [-Math.cos(phi1), Math.sin(phi1) * Math.cos(theta1), -Math.sin(phi1) * Math.sin(theta1)],
                [0, Math.sin(theta1), Math.cos(theta1)]];
                        
    TMatrix2 = [[1, 0, 0],
                [0, Math.cos(theta2), -Math.sin(theta2)],
                [0, Math.sin(theta2), Math.cos(theta2)]];
                    
    TMatrix3 = [[Math.cos(omega1), 0, -Math.sin(omega1)],
                [0, 1, 0],
                [Math.sin(omega1), 0, Math.cos(omega1)]];
                    
    TMatrix4 = [[1, 0, 0],
                [0, Math.cos(theta3), -Math.sin(theta3)],
                [0, Math.sin(theta3), Math.cos(theta3)]];
                    
    TMatrix5 = [[Math.cos(omega2), 0, -Math.sin(omega2)],
                [0, 1, 0],
                [Math.sin(omega2), 0, Math.cos(omega2)]];
```

*   **201-202 строчки** – перевод углов, на которые будут поворачиваться узлы, из градусов в радианы

По сути, выражение осей одной СК через оси другой, которое производится с помощью тех же самых матриц поворота.

*   **204-222 строчки** – определение матриц поворота

```javascript
    C1 = [[0], [R1], [0]];
    C2 = [[0], [R2], [0]];
    C3 = [[0], [R3], [0]];
    C4 = [[0], [R4], [0]];
    C5 = [[-l], [R5], [0]];
    C6 = [[l], [R5], [0]];
              
    A1 = TMatrix1;
    A2 = MultiplyMatrix(A1, TMatrix2);
    A3 = MultiplyMatrix(A2, TMatrix3);
    A3_ = MultiplyMatrix(TMatrix2, TMatrix3);
    A4 = MultiplyMatrix(A3, TMatrix4);   
    A4_ = MultiplyMatrix(A3_, TMatrix4);
    A5 = MultiplyMatrix(A4, TMatrix5);
    A5_ = MultiplyMatrix(A4_, TMatrix5);
```

*   **224-246 строчки** – определение матриц-векторов центров узлов
*   **248-255 строчки** – создание преобразующих матриц, нужных для определения углов поворота узлов при повороте предыдущих узлов, от которых зависит их положение в пространстве

```javascript
if (first) {
    if (tip_height > -64 || (tip_height <= -64 && beta_r > 0)) { 
        if ((-Math.PI/4 < phi1 || (-Math.PI/4 >= phi1 && alpha_r > 0))  && (phi1 < 5*Math.PI/4) || (5*Math.PI/4 <= phi1 && alpha_r < 0)) {
            phi1 += alpha_r; 
            if ((0 < theta1 || (theta1 <= 0 && beta_r > 0)) && (theta1 < Math.PI/2 || (Math.PI/2 <= theta1 && beta_r < 0))) {
                theta1 += beta_r;
                SetPosition();
                
                cubeL.position.x = -26*Math.sin(phi1);
                cubeL.position.y = 26*Math.cos(phi1);
                cubeL.position.z = -15;
                
                cubeR.position.x = 26*Math.sin(phi1);
                cubeR.position.y = -26*Math.cos(phi1);
                cubeR.position.z = -15;
                               
                cylinder2.position.x = 2*cube1.position.x;
                cylinder2.position.y = 2*cube1.position.y;
                cylinder2.position.z = 2*cube1.position.z;
                
                cylinder3.position.x = 2*cube1.position.x - 2*cube2.position.x + 2*cube3.position.x;
                cylinder3.position.y = 2*cube1.position.y - 2*cube2.position.y + 2*cube3.position.y;
                cylinder3.position.z = 2*cube1.position.z - 2*cube2.position.z + 2*cube3.position.z;
                
                cube1.rotateX(beta_r);
                cube1.rotateZ(A1[2][2]*alpha_r);
                cube1.rotateY(A1[2][1]*alpha_r);
                    
                cube2.rotateX(beta_r);
                cube2.rotateY(A2[2][1]*alpha_r);
                cube2.rotateZ(A2[2][2]*alpha_r);
                    
                cube3.rotateX(A3_[0][0]*beta_r + A3[2][0]*alpha_r);
                cube3.rotateY(A3_[0][1]*beta_r + A3[2][1]*alpha_r);
                cube3.rotateZ(A3_[0][2]*beta_r + A3[2][2]*alpha_r);
                
                cube4.rotateX(A4_[0][0]*beta_r + A4[2][0]*alpha_r);
                cube4.rotateY(A4_[0][1]*beta_r + A4[2][1]*alpha_r);
                cube4.rotateZ(A4_[0][2]*beta_r + A4[2][2]*alpha_r);
                
                gripperL.rotateX(A5_[0][0]*beta_r + A5[2][0]*alpha_r);
                gripperL.rotateY(A5_[0][1]*beta_r + A5[2][1]*alpha_r);
                gripperL.rotateZ(A5_[0][2]*beta_r + A5[2][2]*alpha_r);
                
                gripperR.rotateX(A5_[0][0]*beta_r + A5[2][0]*alpha_r);
                gripperR.rotateY(A5_[0][1]*beta_r + A5[2][1]*alpha_r);
                gripperR.rotateZ(A5_[0][2]*beta_r + A5[2][2]*alpha_r);
                
                cubeL.rotateZ(alpha_r);
                cubeR.rotateZ(alpha_r);
                cylinder1.rotateZ(alpha_r);
                cylinder2.rotateZ(alpha_r);
                
                cylinder3.rotateY(-A4_[0][0]*beta_r - A4[2][0]*alpha_r);
                cylinder3.rotateX(A4_[0][1]*beta_r + A4[2][1]*alpha_r);
                cylinder3.rotateZ(A4_[0][2]*beta_r + A4[2][2]*alpha_r);
            }
        }
    }   
}
```

*   **258-259 строчки** – изменение углов поворота 1 узла в соответствии с переданными значениями
*   **279-311 строчки** – поворот всех узлов манипулятора

В случаях управления остальными четырьмя узлами код аналогичный.

```javascript
if (sixth) {    
    SetPosition();
        
    if (l == 13 && beta < 0) {
        l += beta;
    }
    if (l == 2 && beta > 0) {
        l += beta;
    }
    if (2 < l && l < 13) {
        l += beta;
    }
}
```

*   **395-403 строчки** – изменение расстояния между частями захвата, причем с ограничениями: от 0 до 22
