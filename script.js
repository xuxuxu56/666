// 页面加载完成后执行所有图形绘制
document.addEventListener('DOMContentLoaded', function() {
    // 显示颜色名称和Colormaps信息
    displayColorInfo();
    
    // 绘制基础图形
    drawBasicLineChart();
    drawMarkedLineChart();
    drawTextAnnotatedChart();
    
    // 绘制综合应用案例
    drawBookPurchaseChart();
    drawExchangeRateChart();
    drawProductSalesChart();
    drawTemperatureChart();
    drawTrigonometryChart();
    drawKochSnowflakeChart();
});

// 显示颜色信息
function displayColorInfo() {
    const colorNames = {
        'aliceblue': '#F0F8FF', 'antiquewhite': '#FAEBD7', 'aqua': '#00FFFF',
        'aquamarine': '#7FFFD4', 'azure': '#F0FFFF', 'beige': '#F5F5DC',
        'bisque': '#FFE4C4', 'black': '#000000', 'blanchedalmond': '#FFEBCD',
        'blue': '#0000FF', 'blueviolet': '#8A2BE2', 'brown': '#A52A2A',
        'burlywood': '#DEB887', 'cadetblue': '#5F9EA0', 'chartreuse': '#7FFF00',
        'chocolate': '#D2691E', 'coral': '#FF7F50', 'cornflowerblue': '#6495ED',
        'cornsilk': '#FFF8DC', 'crimson': '#DC143C', 'cyan': '#00FFFF',
        'darkblue': '#00008B', 'darkcyan': '#008B8B', 'darkgoldenrod': '#B8860B'
    };
    
    const colormaps = [
        'Accent', 'Blues', 'BrBG', 'BuGn', 'BuPu', 'CMRmap', 'Dark2', 'GnBu',
        'Greens', 'Greys', 'OrRd', 'Oranges', 'PRGn', 'Paired', 'Pastel1',
        'Pastel2', 'PiYG', 'PuBu', 'PuBuGn', 'PuOr', 'PuRd', 'Purples',
        'RdBu', 'RdGy', 'RdPu', 'RdYlBu', 'RdYlGn', 'Reds', 'Set1', 'Set2',
        'Set3', 'Spectral', 'Wistia', 'YlGn', 'YlGnBu', 'YlOrBr', 'YlOrRd'
    ];
    
    // 显示颜色名称（截取部分显示）
    let colorHtml = '';
    let count = 0;
    for (const [name, hex] of Object.entries(colorNames)) {
        colorHtml += `<span style="color: ${hex}">${name}: ${hex}</span> `;
        count++;
        if (count % 4 === 0) colorHtml += '<br>';
    }
    document.getElementById('colorNames').innerHTML = colorHtml;
    
    // 显示Colormaps
    let colormapHtml = colormaps.map(cmap => 
        `<span style="background: linear-gradient(to right, #87CEEB, #B0E0E6); color: #2C3E50; padding: 2px 8px; margin: 2px; border-radius: 3px; display: inline-block;">${cmap}</span>`
    ).join('');
    document.getElementById('colormapsList').innerHTML = colormapHtml;
}

// 基础折线图
function drawBasicLineChart() {
    const canvas = document.getElementById('basicLineChart');
    const ctx = canvas.getContext('2d');
    
    // 设置画布
    const width = canvas.width;
    const height = canvas.height;
    const padding = 50;
    
    // 清空画布
    ctx.clearRect(0, 0, width, height);
    
    // 绘制坐标轴
    ctx.strokeStyle = '#4682B4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // 绘制数据点
    const data = [3, 4, 5];
    const xScale = (width - 2 * padding) / 2;
    const yScale = (height - 2 * padding) / 5;
    
    ctx.strokeStyle = '#87CEEB';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    for (let i = 0; i < data.length; i++) {
        const x = padding + i * xScale;
        const y = height - padding - data[i] * yScale;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    
    // 绘制数据点标记
    ctx.fillStyle = '#B0E0E6';
    for (let i = 0; i < data.length; i++) {
        const x = padding + i * xScale;
        const y = height - padding - data[i] * yScale;
        
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fill();
    }
    
    // 添加坐标轴标签
    ctx.fillStyle = '#4682B4';
    ctx.font = '14px Arial';
    ctx.fillText('x', width - 20, height - padding + 20);
    ctx.fillText('y', padding - 20, padding - 10);
}

// 带标记的折线图
function drawMarkedLineChart() {
    const canvas = document.getElementById('markedLineChart');
    const ctx = canvas.getContext('2d');
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 50;
    
    ctx.clearRect(0, 0, width, height);
    
    // 绘制坐标轴
    ctx.strokeStyle = '#4682B4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // 绘制带星形标记的折线
    const data = [3, 4, 5];
    const xScale = (width - 2 * padding) / 2;
    const yScale = (height - 2 * padding) / 5;
    
    // 绘制折线
    ctx.strokeStyle = '#87CEEB';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    for (let i = 0; i < data.length; i++) {
        const x = padding + i * xScale;
        const y = height - padding - data[i] * yScale;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    
    // 绘制星形标记
    ctx.fillStyle = '#E0F7FA';
    for (let i = 0; i < data.length; i++) {
        const x = padding + i * xScale;
        const y = height - padding - data[i] * yScale;
        
        drawStar(ctx, x, y, 8, 5);
    }
}

// 带文本标注的折线图
function drawTextAnnotatedChart() {
    const canvas = document.getElementById('textAnnotatedChart');
    const ctx = canvas.getContext('2d');
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 50;
    
    ctx.clearRect(0, 0, width, height);
    
    // 绘制坐标轴
    ctx.strokeStyle = '#4682B4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // 绘制折线
    const data = [3, 4, 5];
    const xScale = (width - 2 * padding) / 2;
    const yScale = (height - 2 * padding) / 5;
    
    ctx.strokeStyle = '#87CEEB';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    for (let i = 0; i < data.length; i++) {
        const x = padding + i * xScale;
        const y = height - padding - data[i] * yScale;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    
    // 绘制文本标注
    ctx.fillStyle = '#4682B4';
    ctx.font = 'bold 16px Arial';
    ctx.fillText('y=x+2', padding + xScale * 0.9, height - padding - data[1] * yScale + 15);
    
    // 绘制文本框背景
    ctx.fillStyle = 'rgba(135, 206, 235, 0.3)';
    ctx.fillRect(padding + xScale * 0.7, height - padding - data[1] * yScale, 80, 30);
    
    // 绘制文本框边框
    ctx.strokeStyle = '#B0E0E6';
    ctx.lineWidth = 2;
    ctx.strokeRect(padding + xScale * 0.7, height - padding - data[1] * yScale, 80, 30);
}

// 图书采购情况对比
function drawBookPurchaseChart() {
    const canvas = document.getElementById('bookPurchaseChart');
    const ctx = canvas.getContext('2d');
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    
    ctx.clearRect(0, 0, width, height);
    
    // 数据
    const categories = ['家庭', '小说', '心理', '科技', '儿童'];
    const region1 = [1200, 2400, 1800, 2200, 1600];
    const region2 = [1050, 2100, 1300, 1600, 1340];
    
    const barWidth = 40;
    const maxValue = Math.max(...region1) + Math.max(...region2);
    const yScale = (height - 2 * padding) / maxValue;
    const xScale = (width - 2 * padding) / categories.length;
    
    // 绘制柱状图
    for (let i = 0; i < categories.length; i++) {
        const x = padding + i * xScale + xScale/2 - barWidth;
        
        // 地区1（蓝色）
        ctx.fillStyle = '#87CEEB';
        ctx.fillRect(x, height - padding - region1[i] * yScale, barWidth, region1[i] * yScale);
        
        // 地区2（浅蓝色）
        ctx.fillStyle = '#B0E0E6';
        ctx.fillRect(x, height - padding - (region1[i] + region2[i]) * yScale, barWidth, region2[i] * yScale);
    }
    
    // 添加图例
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(padding, padding - 30, 20, 20);
    ctx.fillStyle = '#4682B4';
    ctx.font = '14px Arial';
    ctx.fillText('地区1', padding + 25, padding - 15);
    
    ctx.fillStyle = '#B0E0E6';
    ctx.fillRect(padding + 80, padding - 30, 20, 20);
    ctx.fillStyle = '#4682B4';
    ctx.fillText('地区2', padding + 105, padding - 15);
    
    // 添加坐标轴标签
    ctx.fillStyle = '#4682B4';
    ctx.font = '16px Arial';
    ctx.fillText('图书种类', width/2 - 40, height - 20);
    ctx.save();
    ctx.rotate(-Math.PI/2);
    ctx.fillText('采购数量(本)', -height/2 - 40, 20);
    ctx.restore();
    
    // 添加标题
    ctx.fillText('地区1和地区2对各类图书的采购情况', width/2 - 150, 30);
}

// 美元/人民币汇率走势
function drawExchangeRateChart() {
    const canvas = document.getElementById('exchangeRateChart');
    const ctx = canvas.getContext('2d');
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    
    ctx.clearRect(0, 0, width, height);
    
    // 数据
    const dates = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 17, 18, 19, 24, 25, 26, 31];
    const rate2017 = [6.8007, 6.8007, 6.8015, 6.8015, 6.8060, 6.8060, 6.8060, 6.8036, 
                     6.8025, 6.7877, 6.7835, 6.7758, 6.7700, 6.7463, 6.7519, 6.7511, 
                     6.7511, 6.7539, 6.7265];
    const rate2019 = [6.8640, 6.8705, 6.8697, 6.8697, 6.8697, 6.8881, 6.8853, 6.8856, 
                     6.8677, 6.8662, 6.8662, 6.8662, 6.8827, 6.8761, 6.8635, 6.8860, 
                     6.8737, 6.8796, 6.8841];
    
    const xScale = (width - 2 * padding) / (Math.max(...dates) - Math.min(...dates));
    const yScale = (height - 2 * padding) / (Math.max(...rate2017, ...rate2019) - Math.min(...rate2017, ...rate2019));
    
    // 绘制2017年汇率（湖蓝色实线）
    ctx.strokeStyle = '#4682B4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    for (let i = 0; i < dates.length; i++) {
        const x = padding + (dates[i] - 3) * xScale;
        const y = height - padding - (rate2017[i] - 6.72) * yScale;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    
    // 绘制2019年汇率（天蓝色虚线）
    ctx.strokeStyle = '#87CEEB';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 5]);
    ctx.beginPath();
    
    for (let i = 0; i < dates.length; i++) {
        const x = padding + (dates[i] - 3) * xScale;
        const y = height - padding - (rate2019[i] - 6.72) * yScale;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    ctx.setLineDash([]);
    
    // 添加图例和标题
    ctx.fillStyle = '#4682B4';
    ctx.font = '14px Arial';
    ctx.fillText('2017年7月美元/人民币汇率', padding + 200, padding - 20);
    ctx.fillText('2019年7月美元/人民币汇率', padding + 200, padding - 40);
    
    ctx.strokeStyle = '#4682B4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(padding + 180, padding - 25);
    ctx.lineTo(padding + 220, padding - 25);
    ctx.stroke();
    
    ctx.strokeStyle = '#87CEEB';
    ctx.setLineDash([10, 5]);
    ctx.beginPath();
    ctx.moveTo(padding + 180, padding - 45);
    ctx.lineTo(padding + 220, padding - 45);
    ctx.stroke();
    ctx.setLineDash([]);
}

// 不同产品销售情况
function drawProductSalesChart() {
    const canvas = document.getElementById('productSalesChart');
    const ctx = canvas.getContext('2d');
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    
    ctx.clearRect(0, 0, width, height);
    
    // 数据
    const quarters = ['第1季度', '第2季度', '第3季度', '第4季度'];
    const productA = [2144, 4617, 7674, 6666];
    const productB = [853, 1214, 2414, 4409];
    const productC = [153, 155, 292, 680];
    
    const xScale = (width - 2 * padding) / 3;
    const yScale = (height - 2 * padding) / Math.max(...productA);
    
    // 绘制产品A（菱形标记实线）
    drawLineWithMarkers(ctx, productA, '#4682B4', 'diamond', padding, height - padding, xScale, yScale);
    
    // 绘制产品B（三角形标记点线）
    ctx.setLineDash([5, 5]);
    drawLineWithMarkers(ctx, productB, '#87CEEB', 'triangle', padding, height - padding, xScale, yScale);
    ctx.setLineDash([]);
    
    // 绘制产品C（正方形标记虚线）
    ctx.setLineDash([10, 5]);
    drawLineWithMarkers(ctx, productC, '#B0E0E6', 'square', padding, height - padding, xScale, yScale);
    ctx.setLineDash([]);
    
    // 添加图例
    ctx.fillStyle = '#4682B4';
    ctx.font = '14px Arial';
    ctx.fillText('产品A', padding + 200, padding - 20);
    ctx.fillText('产品B', padding + 200, padding - 40);
    ctx.fillText('产品C', padding + 200, padding - 60);
}

// 最高最低温度走势
function drawTemperatureChart() {
    const canvas = document.getElementById('temperatureChart');
    const ctx = canvas.getContext('2d');
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    
    ctx.clearRect(0, 0, width, height);
    
    // 数据
    const dates = Array.from({length: 15}, (_, i) => i + 4);
    const maxTemp = [32, 33, 34, 34, 33, 31, 30, 29, 30, 29, 26, 23, 21, 25, 31];
    const minTemp = [19, 19, 20, 22, 22, 21, 22, 16, 18, 18, 17, 14, 15, 16, 16];
    
    const xScale = (width - 2 * padding) / 14;
    const yScale = (height - 2 * padding) / 40;
    
    // 绘制最高温度
    drawLineWithMarkers(ctx, maxTemp, '#4682B4', 'circle', padding, height - padding, xScale, yScale);
    
    // 绘制最低温度
    drawLineWithMarkers(ctx, minTemp, '#87CEEB', 'circle', padding, height - padding, xScale, yScale);
    
    // 添加温度数值标注
    ctx.fillStyle = '#4682B4';
    ctx.font = '12px Arial';
    for (let i = 0; i < dates.length; i++) {
        const x = padding + i * xScale;
        ctx.fillText(maxTemp[i].toString(), x - 10, height - padding - maxTemp[i] * yScale - 10);
        ctx.fillText(minTemp[i].toString(), x - 10, height - padding - minTemp[i] * yScale - 10);
    }
}

// 三角函数填充图
function drawTrigonometryChart() {
    const canvas = document.getElementById('trigonometryChart');
    const ctx = canvas.getContext('2d');
    
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    
    ctx.clearRect(0, 0, width, height);
    
    // 生成三角函数数据
    const points = 200;
    const sinData = [];
    const cosData = [];
    
    for (let i = 0; i < points; i++) {
        const x = (i / points) * 8 * Math.PI;
        sinData.push(Math.sin(x));
        cosData.push(Math.cos(1.5 * x / Math.PI) / 2);
    }
    
    const xScale = (width - 2 * padding) / (8 * Math.PI);
    const yScale = (height - 2 * padding) / 2;
    
    // 绘制正弦曲线
    ctx.strokeStyle = '#4682B4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    for (let i = 0; i < points; i++) {
        const x = padding + (i / points) * (width - 2 * padding);
        const y = height - padding - (sinData[i] + 1) * yScale;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    
    // 绘制余弦曲线
    ctx.strokeStyle = '#87CEEB';
    ctx.lineWidth = 2;
    ctx.beginPath();
    
    for (let i = 0; i < points; i++) {
        const x = padding + (i / points) * (width - 2 * padding);
        const y = height - padding - (cosData[i] + 1) * yScale;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    ctx.stroke();
    
    // 填充区域
    ctx.fillStyle = 'rgba(135, 206, 235, 0.3)';
    ctx.beginPath();
    
    for (let i = 0; i < points; i++) {
        const x = padding + (i / points) * (width - 2 * padding);
        const ySin = height - padding - (sinData[i] + 1) * yScale;
        const yCos = height - padding - (cosData[i] + 1) * yScale;
        
        if (i === 0) {
            ctx.moveTo(x, ySin);
        } else {
            ctx.lineTo(x, ySin);
        }
    }
    
    for (let i = points - 1; i >= 0; i--) {
        const x = padding + (i / points) * (width - 2 * padding);
        const yCos = height - padding - (cosData[i] + 1) * yScale;
        ctx.lineTo(x, yCos);
    }
    
    ctx.closePath();
    ctx.fill();
}

// 科赫雪花 - 标准的科赫曲线算法
function drawKochSnowflakeChart() {
    const canvas = document.getElementById('kochSnowflakeChart');
    const ctx = canvas.getContext('2d');
    
    const width = canvas.width;
    const height = canvas.height;
    
    ctx.clearRect(0, 0, width, height);
    
    // 科赫曲线生成函数
    function kochCurve(p0, p1, depth) {
        if (depth === 0) {
            return [p0, p1];
        }
        
        const dx = p1.x - p0.x;
        const dy = p1.y - p0.y;
        
        // 三等分点
        const p2 = { x: p0.x + dx / 3, y: p0.y + dy / 3 };
        const p4 = { x: p0.x + 2 * dx / 3, y: p0.y + 2 * dy / 3 };
        
        // 计算等边三角形顶点
        const angle = Math.PI / 3;
        const p3 = {
            x: p2.x + Math.cos(angle) * (p4.x - p2.x) - Math.sin(angle) * (p4.y - p2.y),
            y: p2.y + Math.sin(angle) * (p4.x - p2.x) + Math.cos(angle) * (p4.y - p2.y)
        };
        
        const points1 = kochCurve(p0, p2, depth - 1);
        const points2 = kochCurve(p2, p3, depth - 1);
        const points3 = kochCurve(p3, p4, depth - 1);
        const points4 = kochCurve(p4, p1, depth - 1);
        
        return [...points1, ...points2.slice(1), ...points3.slice(1), ...points4.slice(1)];
    }
    
    // 生成科赫雪花
    const centerX = width / 2;
    const centerY = height / 2;
    const size = 100;
    
    // 初始三角形顶点
    const vertices = [
        { x: centerX, y: centerY - size },
        { x: centerX + size * Math.sqrt(3) / 2, y: centerY + size / 2 },
        { x: centerX - size * Math.sqrt(3) / 2, y: centerY + size / 2 }
    ];
    
    // 绘制科赫雪花（3级迭代）
    ctx.strokeStyle = '#4682B4';
    ctx.fillStyle = 'rgba(135, 206, 235, 0.3)';
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    
    for (let i = 0; i < 3; i++) {
        const p0 = vertices[i];
        const p1 = vertices[(i + 1) % 3];
        
        const points = kochCurve(p0, p1, 3);
        
        ctx.moveTo(points[0].x, points[0].y);
        for (let j = 1; j < points.length; j++) {
            ctx.lineTo(points[j].x, points[j].y);
        }
    }
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // 添加标题
    ctx.fillStyle = '#4682B4';
    ctx.font = '16px Arial';
    ctx.fillText('标准科赫雪花（3级迭代）', width/2 - 80, 30);
}

// 辅助函数：绘制带标记的折线
function drawLineWithMarkers(ctx, data, color, markerType, startX, startY, xScale, yScale) {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    
    for (let i = 0; i < data.length; i++) {
        const x = startX + i * xScale;
        const y = startY - data[i] * yScale;
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        // 绘制标记
        drawMarker(ctx, x, y, markerType, 6);
    }
    
    ctx.stroke();
}

// 辅助函数：绘制标记
function drawMarker(ctx, x, y, type, size) {
    ctx.fillStyle = ctx.strokeStyle;
    
    switch (type) {
        case 'circle':
            ctx.beginPath();
            ctx.arc(x, y, size, 0, 2 * Math.PI);
            ctx.fill();
            break;
        case 'square':
            ctx.fillRect(x - size, y - size, size * 2, size * 2);
            break;
        case 'triangle':
            ctx.beginPath();
            ctx.moveTo(x, y - size);
            ctx.lineTo(x - size, y + size);
            ctx.lineTo(x + size, y + size);
            ctx.closePath();
            ctx.fill();
            break;
        case 'diamond':
            ctx.beginPath();
            ctx.moveTo(x, y - size);
            ctx.lineTo(x - size, y);
            ctx.lineTo(x, y + size);
            ctx.lineTo(x + size, y);
            ctx.closePath();
            ctx.fill();
            break;
    }
}

// 辅助函数：绘制星形
function drawStar(ctx, cx, cy, spikes, outerRadius) {
    const innerRadius = outerRadius / 2;
    const step = Math.PI / spikes;
    
    ctx.beginPath();
    
    for (let i = 0; i < 2 * spikes; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = i * step - Math.PI / 2;
        const x = cx + radius * Math.cos(angle);
        const y = cy + radius * Math.sin(angle);
        
        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }
    
    ctx.closePath();
    ctx.fill();
}