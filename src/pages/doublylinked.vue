<template>
	<!-- <h1>区块格式化上下文</h1>
	<h2>包含内部浮动</h2>
	<div class="container">
		<div class="left">我是浮动元素</div>
	</div>
	<h2>排除外部浮动</h2>
	<div class="container2 container">
		<div class="left">我是浮动元素</div>
		<div class="content"></div>
	</div> -->
	<h2>阻止外边距重叠</h2>
	<div class="container3 container">
		<div></div>
		<div></div>
	</div>
</template>
<style lang="scss" scoped>
.container1 {
	background-color: rosybrown;
}

.container {
	width: 80px;
	height: 50px;
}

.left {
	float: left;
	width: 20px;
	height: 20px;
	background-color: darkblue;
}

.content {
	height: 100%;
	overflow: hidden;
	background-color: yellow;
}
.container3 > div {
	width: 100px;
	height: 100px;
	margin: 20px;
	background-color: lightcoral;
}
.container3 > div:last-child {
	background-color: khaki;
}
</style>
