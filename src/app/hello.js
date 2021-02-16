angular
  .module('app')
  .component('app', {
    templateUrl: 'app/hello.html',
    // MathFactory, MathService
    controller: function (ContactFactory) {
      var vm = this;

      vm.hero = 'New contact';

       vm.form = {
        name     : '',
        telephone: '',
        email    : ''
      };

      vm.add = add;

      function add(contact) {
        if (!contact) {
          alert('You must need a valid contact');
          return;
        }

        return ContactFactory.add(contact);

      //   vm.form = {
      //   name = '',
      //   telephone = '',
      //   email = ''
      // };
      }
      
      // vm.hello = 'Hel lo World!';

      // vm.person = {
      // 	name: 'Lucas',
      // 	lastname: `Paris`
      // };


      // vm.list = [{
      //   name: 'Francieli',
      //   lastname: 'Souza'
      // },
      // {
      //   name: 'Breno',
      //   lastname: 'Antonuci'
      // },
      // {
      //   name: 'Bruno',
      //   lastname: 'Heringer'
      // }
      // ];

      // vm.alertMe = function() {
      // 	alert(vm.person.name +' '+ vm.person.lastname);
      // };

      // vm.sum = function(num1, num2){
      // 	return alert(MathService.sumService(num1, num2));
      // };

      // vm.sub = function(num1, num2){
      // 	return alert(MathService.subService(num1, num2));

      // };
    }
  });
