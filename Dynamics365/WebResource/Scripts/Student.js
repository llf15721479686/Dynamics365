

var Form = {
  
    OnLoad: async function (ExecutionContext) {
        debugger;
        var formContext = ExecutionContext.getFormContext();
        var formType = formContext.ui.getFormType();

        if (formType <= 1) {

        } else {

        }
    } 
};



//去除Id中括号
const DelBrace = s => s.replace('{', '').replace('}', ''); 
