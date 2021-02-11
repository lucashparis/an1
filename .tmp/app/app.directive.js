angular
	.module('app')
	.directive('appDirective', function(){
		return{
			// restrict:
			template: '<h1>My directive</h1>',
			scope: {
				name: '@',
				lastname: '@'
			},
			link: function($scope, $element, $attr){
				console.log($scope);
			}
			// bindToController:
			// required:
		}
	});