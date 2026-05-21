import { Component } from '@angular/core';
 
 
//@component is a decorator function that specifies the Angular metadata for the component.
// from Angular 19 onwards, by default standalone is set to true, so we don't need to specify it explicitly.
@Component({
  //selector: 'app-home', //every component defines as CSS Selector, that determines how the component
  // is used in a template. In this case, the selector is 'app-home', which means that this component can be used in a template as <app-home></app-home>.
  //here app-home is type selector, which is based on HTML element name.
 
  //attribute selector is also possible, which is based on HTML attribute name. For example, if we want to use this component as an attribute selector, we can change the selector to '[app-home]'. In this case, we can use this component in a template as <div app-home></div>.
  //selector: '[app-home]',
 
  //class selector is also possible, which is based on HTML class name. For example, if we want to use this component as a class selector, we can change the selector to '.app-home'. In this case, we can use this component in a template as <div class="app-home"></div>.
  selector: 'app-home',
 
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home {}
 
 