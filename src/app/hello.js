angular
  .module('app')
  .component('app', {
    templateUrl: 'app/hello.html',
    controller: function (MathFactory, MathService) {
      var vm = this;

      vm.hello = 'Hello World!';

      vm.person = {
      	name: 'Lucas',
      	lastname: `Paris`
      };


      vm.list = [{
        name: 'Francieli',
        lastname: 'Souza'
      },
      {
        name: 'Breno',
        lastname: 'Antonuci'
      },
      {
        name: 'Bruno',
        lastname: 'Heringer'
      }
      ];

      vm.alertMe = function() {
      	alert(vm.person.name +' '+ vm.person.lastname);
      };

      vm.sum = function(num1, num2){
      	return alert(MathService.sumService(num1, num2));
      };

      vm.sub = function(num1, num2){
      	return alert(MathService.subService(num1, num2));

      };
    }
  });
