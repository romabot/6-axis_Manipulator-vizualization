window.addEventListener("load", main, false);

function main() {
    var width = window.innerWidth;
    var height = window.innerHeight;
    var canvas = document.getElementById('canvas');
    
    canvas.setAttribute('width', width);
    canvas.setAttribute('height', height);
    
    var r = 1200, l = 13;
    var phi1 = Math.PI/2, omega1 = 0, omega2 = 0, theta1 = 0, theta2 = 0, theta3 = 0, R1 = 100, R2 = 40, R3 = 40, R4 = 30, R5 = 12;
    
    // Флаги активных суставов
    var first = false, second = false, third = false, fourth = false, fifth = false, sixth = false;
    
    // Скорости вращения (управляются кнопками)
    var rotateSpeed1 = 0, rotateSpeed2 = 0;
    
    var C1, C2, C3, C4, C5, C6;
    var A1, A2, A3, A4, A3_, A4_;
    var TMatrix1, TMatrix2, TMatrix3, TMatrix4, TMatrix5;
    
    var renderer = new THREE.WebGLRenderer({canvas: canvas, antialias: true});
    renderer.setClearColor(0x0f172a); // Темно-синий фон
    
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 5000);
    var worldAxis = new THREE.AxesHelper(200);
    scene.add(worldAxis);
    
    // Начальная установка камеры
    camera.position.set(0, 0, r);
    camera.lookAt(0, 0, 0);
    
    // --- УЛУЧШЕННОЕ ОСВЕЩЕНИЕ ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); 
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 0.6);
    mainLight.position.set(1000, 2000, 1500);
    scene.add(mainLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(-1500, -500, -1000);
    scene.add(fillLight);

    const pointLight = new THREE.PointLight(0x60a5fa, 0.4, 5000);
    pointLight.position.set(500, 500, 1000);
    scene.add(pointLight);

    const headlight = new THREE.DirectionalLight(0xffffff, 0.8);
    headlight.position.copy(camera.position);
    headlight.target.position.set(0, 0, 0);
    scene.add(headlight);
    scene.add(headlight.target);
    
    const geometry = new THREE.BoxGeometry(1000, 1000, 1);
    const material = new THREE.MeshPhongMaterial({color: 0x1e293b, side: THREE.DoubleSide});
    const plane = new THREE.Mesh(geometry, material);
    plane.position.set(0, 0, -65);
    scene.add(plane);
    
    const material_c = new THREE.MeshPhongMaterial({color: 0x3b82f6, wireframe:false, shininess: 100});
    const cylGeo = new THREE.CylinderGeometry(35, 35, 40, 20);
    const cylinder = new THREE.Mesh(cylGeo, material_c);
    cylinder.position.set(0, 0, -45);
    cylinder.rotateX(Math.PI/2);
    scene.add(cylinder);
    
    const material_c1 = new THREE.MeshPhongMaterial({color: 0x3b82f6, wireframe:false, shininess: 100});
    const cylGeo1 = new THREE.CylinderGeometry(15, 15, 60, 20);
    const cylinder1 = new THREE.Mesh(cylGeo1, material_c1);
    cylinder1.position.set(0, 0, 0);
    cylinder1.rotateZ(Math.PI/2);
    scene.add(cylinder1);
    
    const materialL = new THREE.MeshPhongMaterial({color: 0x3b82f6, wireframe:false, shininess: 100});
    const cubeGeoL = new THREE.BoxGeometry(8, 30, 30);
    const cubeL = new THREE.Mesh(cubeGeoL, materialL);
    cubeL.position.set(-26, 0, -15);
    scene.add(cubeL);
    
    const materialR = new THREE.MeshPhongMaterial({color: 0x3b82f6, wireframe:false, shininess: 100});
    const cubeGeoR = new THREE.BoxGeometry(8, 30, 30);
    const cubeR = new THREE.Mesh(cubeGeoR, materialR);
    cubeR.position.set(26, 0, -15);
    scene.add(cubeR);
    
    const material1 = new THREE.MeshPhongMaterial({color: 0x10b981, wireframe:false, shininess: 80});
    const cubeGeo1 = new THREE.BoxGeometry(36, 2*R1, 34);
    const cube1 = new THREE.Mesh(cubeGeo1, material1);
    cube1.position.set(0, 100, 0);
    scene.add(cube1);
    
    const material_c2 = new THREE.MeshPhongMaterial({color: 0x3b82f6, wireframe:false, shininess: 100});
    const cylGeo2 = new THREE.CylinderGeometry(18, 18, 38, 20);
    const cylinder2 = new THREE.Mesh(cylGeo2, material_c2);
    cylinder2.position.set(0, 2*R1, 0);
    cylinder2.rotateZ(Math.PI/2);
    scene.add(cylinder2);
    
    const material2 = new THREE.MeshPhongMaterial({color: 0x10b981, wireframe:false, shininess: 80});
    const cubeGeo2 = new THREE.CylinderGeometry(18, 18, 2*R2, 6);
    const cube2 = new THREE.Mesh(cubeGeo2, material2);
    cube2.position.set(0, 2*R1 + R2, 0);
    scene.add(cube2);
    
    const material3 = new THREE.MeshPhongMaterial({color: 0x10b981, wireframe:false, shininess: 80});
    const cubeGeo3 = new THREE.CylinderGeometry(18, 18, 2*R3, 6);
    const cube3 = new THREE.Mesh(cubeGeo3, material3);
    cube3.position.set(0, 2*(R1 + R2) + R3, 0);
    scene.add(cube3);
    
    const material_c3 = new THREE.MeshPhongMaterial({color: 0x3b82f6, wireframe:false, shininess: 100});
    const cylGeo3 = new THREE.CylinderGeometry(16, 16, 32, 20);
    const cylinder3 = new THREE.Mesh(cylGeo3, material_c3);
    cylinder3.position.set(0, 2*(R1 + R2 + R3), 0);
    cylinder3.rotateZ(Math.PI/2);
    scene.add(cylinder3);
    
    const material4 = new THREE.MeshPhongMaterial({color: 0x10b981, wireframe:false, shininess: 80});
    const cubeGeo4 = new THREE.CylinderGeometry(15, 15, 2*R4, 6);
    const cube4 = new THREE.Mesh(cubeGeo4, material4);
    cube4.position.set(0, 2*(R1 + R2 + R3) + R4, 0);
    scene.add(cube4);
    
    const materialGL = new THREE.MeshPhongMaterial({color: 0x3b82f6, wireframe:false, shininess: 100});
    const cubeGeoG = new THREE.BoxGeometry(4, 24, 10);
    const gripperL = new THREE.Mesh(cubeGeoG, materialGL);
    gripperL.position.set(-13, 2*(R1 + R2 + R3 + R4) + R5, 0);
    scene.add(gripperL);
    
    const materialGR = new THREE.MeshPhongMaterial({color: 0x3b82f6, wireframe:false, shininess: 100});
    const gripperR = new THREE.Mesh(cubeGeoG, materialGR);
    gripperR.position.set(13, 2*(R1 + R2 + R3 + R4) + R5, 0);
    scene.add(gripperR);
    
    // --- Математические функции ---
    function SumMatrix(A,B) {   
        var m = A.length, n = A[0].length, C = [];
        for (var i = 0; i < m; i++) { 
            C[ i ] = [];
            for (var j = 0; j < n; j++) C[ i ][j] = A[i][j]+B[i][j];
        }
        return C;
    }

    function multMatrixNumber(a,A) {   
        var m = A.length, n = A[0].length, B = [];
        for (var i = 0; i < m; i++) {
            B[ i ] = [];
            for (var j = 0; j < n; j++) B[ i ][j] = a*A[ i ][j];
        }
        return B;
    }
    
    function MultiplyMatrix(A,B) {
        var rowsA = A.length, colsA = A[0].length,
            rowsB = B.length, colsB = B[0].length,
            C = [];
        if (colsA != rowsB) return false;
        for (var i = 0; i < rowsA; i++) C[ i ] = [];
        for (var k = 0; k < colsB; k++) { 
            for (var i = 0; i < rowsA; i++) { 
                var t = 0;
                for (var j = 0; j < rowsB; j++) t += A[i][j]*B[j][k];
                C[i][k] = t;
            }
        }
        return C;
    }
        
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
        
    function Rotation(alpha, beta) {    
        let alpha_r = Math.PI*alpha/180;
        let beta_r = Math.PI*beta/180;
            
        TMatrix1 = [[ Math.sin(phi1), Math.cos(phi1)*Math.cos(theta1),  -Math.cos(phi1)*Math.sin(theta1)],
                    [-Math.cos(phi1), Math.sin(phi1)*Math.cos(theta1),  -Math.sin(phi1)*Math.sin(theta1)],
                    [0,                              Math.sin(theta1),                  Math.cos(theta1)]];
                            
        TMatrix2 = [[1,            0,                 0],
                    [0, Math.cos(theta2), -Math.sin(theta2)],
                    [0, Math.sin(theta2), Math.cos(theta2)]];
                        
        TMatrix3 = [[Math.cos(omega1), 0, -Math.sin(omega1)],
                    [0,                1,                 0],
                    [Math.sin(omega1), 0,  Math.cos(omega1)]];
                        
        TMatrix4 = [[1,                0,                 0],
                    [0, Math.cos(theta3), -Math.sin(theta3)],
                    [0, Math.sin(theta3),  Math.cos(theta3)]];
                        
        TMatrix5 = [[Math.cos(omega2), 0, -Math.sin(omega2)],
                    [0,                1,                 0],
                    [Math.sin(omega2), 0,  Math.cos(omega2)]];
            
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

        let tipL_height = 2*cube1.position.z + 2*(cube3.position.z - cube2.position.z) + 2*(gripperL.position.z - cube4.position.z);
        let tipR_height = 2*cube1.position.z + 2*(cube3.position.z - cube2.position.z) + 2*(gripperR.position.z - cube4.position.z);
        let tip_height = Math.min(tipL_height, tipR_height);
                        
        if (first) {
            if (tip_height > -64 || (tip_height <= -64 && beta_r > 0)) { 
                let applied_alpha = 0;
                let applied_beta = 0;

                // Независимое обновление вертикального угла (phi1)
                if (alpha_r !== 0) {
                    let new_phi1 = phi1 + alpha_r;
                    if (new_phi1 >= -Math.PI/4 && new_phi1 <= 5*Math.PI/4) {
                        phi1 = new_phi1;
                        applied_alpha = alpha_r;
                    }
                }

                // Независимое обновление горизонтального угла (theta1)
                if (beta_r !== 0) {
                    let new_theta1 = theta1 + beta_r;
                    if (new_theta1 >= 0 && new_theta1 <= Math.PI/2) {
                        theta1 = new_theta1;
                        applied_beta = beta_r;
                    }
                }

                // Если хотя бы один угол изменился, обновляем сцену
                if (applied_alpha !== 0 || applied_beta !== 0) {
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
                    
                    cube1.rotateX(applied_beta);
                    cube1.rotateZ(A1[2][2]*applied_alpha);
                    cube1.rotateY(A1[2][1]*applied_alpha);
                        
                    cube2.rotateX(applied_beta);
                    cube2.rotateY(A2[2][1]*applied_alpha);
                    cube2.rotateZ(A2[2][2]*applied_alpha);
                        
                    cube3.rotateX(A3_[0][0]*applied_beta + A3[2][0]*applied_alpha);
                    cube3.rotateY(A3_[0][1]*applied_beta + A3[2][1]*applied_alpha);
                    cube3.rotateZ(A3_[0][2]*applied_beta + A3[2][2]*applied_alpha);
                    
                    cube4.rotateX(A4_[0][0]*applied_beta + A4[2][0]*applied_alpha);
                    cube4.rotateY(A4_[0][1]*applied_beta + A4[2][1]*applied_alpha);
                    cube4.rotateZ(A4_[0][2]*applied_beta + A4[2][2]*applied_alpha);
                    
                    gripperL.rotateX(A5_[0][0]*applied_beta + A5[2][0]*applied_alpha);
                    gripperL.rotateY(A5_[0][1]*applied_beta + A5[2][1]*applied_alpha);
                    gripperL.rotateZ(A5_[0][2]*applied_beta + A5[2][2]*applied_alpha);
                    
                    gripperR.rotateX(A5_[0][0]*applied_beta + A5[2][0]*applied_alpha);
                    gripperR.rotateY(A5_[0][1]*applied_beta + A5[2][1]*applied_alpha);
                    gripperR.rotateZ(A5_[0][2]*applied_beta + A5[2][2]*applied_alpha);
                    
                    cubeL.rotateZ(applied_alpha);
                    cubeR.rotateZ(applied_alpha);
                    cylinder1.rotateZ(applied_alpha);
                    cylinder2.rotateZ(applied_alpha);
                    
                    cylinder3.rotateY(-A4_[0][0]*applied_beta - A4[2][0]*applied_alpha);
                    cylinder3.rotateX(A4_[0][1]*applied_beta + A4[2][1]*applied_alpha);
                    cylinder3.rotateZ(A4_[0][2]*applied_beta + A4[2][2]*applied_alpha);
                }
            }   
        }
            
        if (second) {
            if (tip_height > -64 || (tip_height <= -64 && beta_r > 0)) {
                if (cylinder3.position.z > -46 || (cylinder3.position.z <= -46 && beta_r > 0)) {
                    let new_theta2 = theta2 + beta_r;
                    if (new_theta2 < 3*Math.PI/4) {
                        theta2 = new_theta2;
                        SetPosition();

                        cylinder3.position.x = 2*cube1.position.x - 2*cube2.position.x + 2*cube3.position.x;
                        cylinder3.position.y = 2*cube1.position.y - 2*cube2.position.y + 2*cube3.position.y;
                        cylinder3.position.z = 2*cube1.position.z - 2*cube2.position.z + 2*cube3.position.z; 
                        
                        cube2.rotateX(beta_r);
                    
                        cube3.rotateX(A3_[0][0]*beta_r);
                        cube3.rotateZ(A3_[0][2]*beta_r);
                        
                        cube4.rotateX(A4_[0][0]*beta_r);
                        cube4.rotateY(A4_[0][1]*beta_r);
                        cube4.rotateZ(A4_[0][2]*beta_r);
                        
                        gripperL.rotateX(A5_[0][0]*beta_r);
                        gripperL.rotateY(A5_[0][1]*beta_r);
                        gripperL.rotateZ(A5_[0][2]*beta_r);
                        
                        gripperR.rotateX(A5_[0][0]*beta_r);
                        gripperR.rotateY(A5_[0][1]*beta_r);
                        gripperR.rotateZ(A5_[0][2]*beta_r);
                        
                        cylinder3.rotateY(-A4_[0][0]*beta_r);
                        cylinder3.rotateX(A4_[0][1]*beta_r);
                        cylinder3.rotateZ(A4_[0][2]*beta_r);
                    }
                }
            }
        }
            
        if (third) {
            if (tip_height > -64 || (tip_height <= -64 && Math.abs(omega1+alpha_r) > Math.abs(omega1))) {
                let new_omega1 = omega1 + alpha_r;
                if (-Math.PI <= new_omega1 && new_omega1 <= Math.PI) {
                    omega1 = new_omega1;
                    SetPosition();
                    
                    cube3.rotateY(-alpha_r);
                    
                    cylinder3.rotateX(-TMatrix4[1][1]*alpha_r);
                    cylinder3.rotateZ(-TMatrix4[1][2]*alpha_r);

                    cube4.rotateY(-alpha_r*Math.cos(theta3));
                    cube4.rotateZ(alpha_r*Math.sin(theta3));    
                    
                    let A5_1 = MultiplyMatrix(TMatrix4, TMatrix5);
                    gripperL.rotateX(-A5_1[1][0]*alpha_r);
                    gripperL.rotateY(-A5_1[1][1]*alpha_r);
                    gripperL.rotateZ(-A5_1[1][2]*alpha_r);
                    
                    gripperR.rotateX(-A5_1[1][0]*alpha_r);
                    gripperR.rotateY(-A5_1[1][1]*alpha_r);
                    gripperR.rotateZ(-A5_1[1][2]*alpha_r);
                }
            }
        }
            
        if (fourth) {
            if (tip_height > -64 || (tip_height <= -64 && beta_r > 0)) {
                let new_theta3 = theta3 + beta_r;
                if (new_theta3 > -3*Math.PI/4 && new_theta3 < 3*Math.PI/4) {
                    theta3 = new_theta3;   
                    SetPosition();
                    
                    cube4.rotateX(beta_r);

                    let A5_1 = MultiplyMatrix(TMatrix4, TMatrix5);
                    gripperL.rotateX(A5_1[0][0]*beta_r);
                    gripperL.rotateY(A5_1[0][1]*beta_r);
                    gripperL.rotateZ(A5_1[0][2]*beta_r);
                    
                    gripperR.rotateX(A5_1[0][0]*beta_r);
                    gripperR.rotateY(A5_1[0][1]*beta_r);
                    gripperR.rotateZ(A5_1[0][2]*beta_r);

                    cylinder3.rotateY(-beta_r);
                }
            }
        }

        if (fifth) {
            if (tip_height > -64 || (tip_height <= -64 && Math.abs(omega2+alpha_r) > Math.abs(omega2))) {
                let new_omega2 = omega2 + alpha_r;
                if (-Math.PI <= new_omega2 && new_omega2 <= Math.PI) {  
                    omega2 = new_omega2;
                    SetPosition();
                    
                    let A5_1 = TMatrix5;
                    gripperL.rotateX(-A5_1[1][0]*alpha_r);
                    gripperL.rotateY(-A5_1[1][1]*alpha_r);
                    gripperL.rotateZ(-A5_1[1][2]*alpha_r);
                    
                    gripperR.rotateX(-A5_1[1][0]*alpha_r);
                    gripperR.rotateY(-A5_1[1][1]*alpha_r);
                    gripperR.rotateZ(-A5_1[1][2]*alpha_r);
                }
            }
        }

        if (sixth) {    
            SetPosition();
            if (l == 13 && beta < 0) l += beta;
            if (l == 2 && beta > 0) l += beta;
            if (2 < l && l < 13) l += beta;
        }
    }
    
    // --- Управление с помощью UI ---
    const buttons = document.querySelectorAll('.btn');
    const jointCards = document.querySelectorAll('.joint-card');

    buttons.forEach(btn => {
        const startAction = (e) => {
            e.preventDefault(); 
            btn.classList.add('pressed');
            
            const jointNum = btn.dataset.joint;
            const axis = btn.dataset.axis;
            const speed = parseFloat(btn.dataset.speed);

            jointCards.forEach(card => {
                if(card.dataset.joint === jointNum) card.classList.add('active');
                else card.classList.remove('active');
            });

            first = jointNum === '1';
            second = jointNum === '2';
            third = jointNum === '3';
            fourth = jointNum === '4';
            fifth = jointNum === '5';
            sixth = jointNum === '6';

            if (axis === 'alpha') rotateSpeed1 = speed;
            if (axis === 'beta') rotateSpeed2 = speed;
        };

        const endAction = (e) => {
            btn.classList.remove('pressed');
            const axis = btn.dataset.axis;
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
    
    // --- УПРАВЛЕНИЕ КАМЕРОЙ (Мышь и Тач) ---
    var isDragging = false;
    var prevX = 0, prevY = 0;
    var camTheta = 0;
    var camPhi = 0;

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

        camTheta = Math.max(-Math.PI/2 + 0.05, Math.min(Math.PI/2 - 0.05, camTheta));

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

    canvas.addEventListener('mousedown', (e) => startDrag(e.clientX, e.clientY));
    window.addEventListener('mousemove', (e) => moveDrag(e.clientX, e.clientY));
    window.addEventListener('mouseup', endDrag);

    canvas.addEventListener('touchstart', (e) => {
        if(e.touches.length === 1) startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, {passive: false});
    
    window.addEventListener('touchmove', (e) => {
        if(isDragging && e.touches.length === 1) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, {passive: false});
    
    window.addEventListener('touchend', endDrag);

    window.addEventListener('resize', () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.setAttribute('width', width);
        canvas.setAttribute('height', height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });

    function loop() {
        headlight.position.copy(camera.position);
        renderer.render(scene, camera);
        Rotation(rotateSpeed1, rotateSpeed2);
        requestAnimationFrame(loop);
    }
    
    renderer.setSize(width, height);
    loop(); 
}
