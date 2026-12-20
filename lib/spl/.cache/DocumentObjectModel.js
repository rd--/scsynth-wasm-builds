/*  Requires: BinaryLargeObject Event EventTarget  */

_declareTrait_2("@AbstractRange", "DocumentObjectModel");
_declareMethodList_3(["@AbstractRange"], "DocumentObjectModel", []);
_declareTrait_2("@AnimationTimeline", "DocumentObjectModel");
_declareMethodList_3(["@AnimationTimeline"], "DocumentObjectModel", [[
  ["currentTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY3VycmVudFRpbWU7CgkJPgoJfQ==",
  function (_self) {
    return _self.currentTime;
  },
]]);
_declareTrait_2("@CharacterData", "DocumentObjectModel");
_declareMethodList_3(["@CharacterData"], "DocumentObjectModel", [[
  ["data"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZGF0YTsKCQk+Cgl9",
  function (_self) {
    return _self.data;
  },
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGVuZ3RoOwoJCT4KCX0=",
  function (_self) {
    return _self.length;
  },
]]);
_declareTrait_2("@CssProperties", "DocumentObjectModel");
_declareMethodList_3(["@CssProperties"], "DocumentObjectModel", [[
  ["at"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5nZXRQcm9wZXJ0eVZhbHVlKG5hbWUpCgl9",
  function (_self, _name) {
    return _getPropertyValue_2(_self, _name);
  },
], [
  ["cssText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY3NzVGV4dDsKCQk+Cgl9",
  function (_self) {
    return _self.cssText;
  },
], [
  ["cssTextMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY3NzVGV4dCA9IF9hU3RyaW5nOwoJCT4KCX0=",
  function (_self, _aString) {
    return _self.cssText = _aString;
  },
], [
  ["getPropertyPriority"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0UHJvcGVydHlQcmlvcml0eSgpOwoJCT4KCX0=",
  function (_self, _name) {
    return _self.getPropertyPriority();
  },
], [
  ["getPropertyValue"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0UHJvcGVydHlWYWx1ZShfbmFtZSk7CgkJPgoJfQ==",
  function (_self, _name) {
    return _self.getPropertyValue(_name);
  },
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGVuZ3RoOwoJCT4KCX0=",
  function (_self) {
    return _self.length;
  },
], [
  ["putInPlace"],
  ["self", "name", "value"],
  "eyA6c2VsZiA6bmFtZSA6dmFsdWUgfAoJCXNlbGYuc2V0UHJvcGVydHkobmFtZSwgdmFsdWUsICcnKQoJfQ==",
  function (_self, _name, _value) {
    return _setProperty_4(_self, _name, _value, "");
  },
], [
  ["removeProperty"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVtb3ZlUHJvcGVydHkoX25hbWUpOwoJCT4KCX0=",
  function (_self, _name) {
    return _self.removeProperty(_name);
  },
], [
  ["setProperties"],
  ["self", "aDictionary"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgfAoJCWFEaWN0aW9uYXJ5LndpdGhJbmRleERvIHsgOnZhbHVlIDprZXkgfAoJCQlzZWxmLnNldFByb3BlcnR5KGtleSwgdmFsdWUsICcnKQoJCX0KCX0=",
  function (_self, _aDictionary) {
    return _withIndexDo_2(_aDictionary, function (_value, _key) {
      return _setProperty_4(_self, _key, _value, "");
    });
  },
], [
  ["setProperty"],
  ["self", "name", "value", "priority"],
  "eyA6c2VsZiA6bmFtZSA6dmFsdWUgOnByaW9yaXR5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5zZXRQcm9wZXJ0eShfbmFtZSwgX3ZhbHVlLCBfcHJpb3JpdHkpOwoJCT4KCX0=",
  function (_self, _name, _value, _priority) {
    return _self.setProperty(_name, _value, _priority);
  },
]]);
_declareTrait_2("@CssRule", "DocumentObjectModel");
_declareMethodList_3(["@CssRule"], "DocumentObjectModel", [[
  ["cssText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY3NzVGV4dDsKCQk+Cgl9",
  function (_self) {
    return _self.cssText;
  },
]]);
_declareTrait_2("@Document", "DocumentObjectModel");
_declareMethodList_3(["@Document"], "DocumentObjectModel", [[
  ["adoptedStyleSheetsMutateInPlace"],
  ["self", "styleSheets"],
  "eyA6c2VsZiA6c3R5bGVTaGVldHMgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuYWRvcHRlZFN0eWxlU2hlZXRzID0gX3N0eWxlU2hlZXRzOwoJCT4KCQluaWwKCX0=",
  function (_self, _styleSheets) {
    _self.adoptedStyleSheets = _styleSheets;
    return null;
  },
], [
  ["body"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYm9keTsKCQk+Cgl9",
  function (_self) {
    return _self.body;
  },
], [
  ["createElement"],
  ["self", "tagName"],
  "eyA6c2VsZiA6dGFnTmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY3JlYXRlRWxlbWVudChfdGFnTmFtZSk7CgkJPgoJfQ==",
  function (_self, _tagName) {
    return _self.createElement(_tagName);
  },
], [
  ["createElement"],
  ["self", "tagName", "attributeDictionary"],
  "eyA6c2VsZiA6dGFnTmFtZSA6YXR0cmlidXRlRGljdGlvbmFyeSB8CgkJbGV0IGVsZW1lbnQgPSBzZWxmLmNyZWF0ZUVsZW1lbnQodGFnTmFtZSk7CgkJZWxlbWVudC5zZXRBdHRyaWJ1dGVzKGF0dHJpYnV0ZURpY3Rpb25hcnkpOwoJCWVsZW1lbnQKCX0=",
  function (_self, _tagName, _attributeDictionary) {
    let _element = _createElement_2(_self, _tagName);
    _setAttributes_2(_element, _attributeDictionary);
    return _element;
  },
], [
  ["createElementNS"],
  ["self", "namespaceURI", "qualifiedName"],
  "eyA6c2VsZiA6bmFtZXNwYWNlVVJJIDpxdWFsaWZpZWROYW1lIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5jcmVhdGVFbGVtZW50TlMoX25hbWVzcGFjZVVSSSwgX3F1YWxpZmllZE5hbWUpOwoJCT4KCX0=",
  function (_self, _namespaceURI, _qualifiedName) {
    return _self.createElementNS(_namespaceURI, _qualifiedName);
  },
], [
  ["createRange"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY3JlYXRlUmFuZ2UoKTsKCQk+Cgl9",
  function (_self) {
    return _self.createRange();
  },
], [
  ["createTextNode"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY3JlYXRlVGV4dE5vZGUoX2FTdHJpbmcpOwoJCT4KCX0=",
  function (_self, _aString) {
    return _self.createTextNode(_aString);
  },
], [
  ["defaultView"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZGVmYXVsdFZpZXc7CgkJPgoJfQ==",
  function (_self) {
    return _self.defaultView;
  },
], [
  ["documentElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZG9jdW1lbnRFbGVtZW50OwoJCT4KCX0=",
  function (_self) {
    return _self.documentElement;
  },
], [
  ["getElementById"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0RWxlbWVudEJ5SWQoX2FTdHJpbmcpOwoJCT4KCX0=",
  function (_self, _aString) {
    return _self.getElementById(_aString);
  },
], [
  ["getSelection"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0U2VsZWN0aW9uKCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.getSelection();
  },
], [
  ["importNode"],
  ["self", "externalNode", "deep"],
  "eyA6c2VsZiA6ZXh0ZXJuYWxOb2RlIDpkZWVwIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5pbXBvcnROb2RlKF9leHRlcm5hbE5vZGUsIF9kZWVwKTsKCQk+Cgl9",
  function (_self, _externalNode, _deep) {
    return _self.importNode(_externalNode, _deep);
  },
], [
  ["parseHtml"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJbGV0IHRlbXBsYXRlID0gc2VsZi5jcmVhdGVFbGVtZW50KCd0ZW1wbGF0ZScpOwoJCXRlbXBsYXRlLmlubmVySHRtbCA6PSBhU3RyaW5nOwoJCSh0ZW1wbGF0ZS5jb250ZW50LmNoaWxkTm9kZXMubGVuZ3RoID0gMSkuaWYgewoJCQl0ZW1wbGF0ZS5jb250ZW50LmZpcnN0Q2hpbGQKCQl9IHsKCQkJc2VsZi5lcnJvcigncGFyc2VIdG1sOiBub3Qgc2luZ3VsYXIgbm9kZScpCgkJfQoJfQ==",
  function (_self, _aString) {
    let _template = _createElement_2(_self, "template");
    _innerHtmlMutateInPlace_2(_template, _aString);
    return _if_3(
      _equalsSign_2(_length_1(_childNodes_1(_content_1(_template))), 1n),
      function () {
        return _firstChild_1(_content_1(_template));
      },
      function () {
        return _error_2(_self, "parseHtml: not singular node");
      },
    );
  },
], [
  ["querySelector"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucXVlcnlTZWxlY3RvcihfYVN0cmluZyk7CgkJPgoJfQ==",
  function (_self, _aString) {
    return _self.querySelector(_aString);
  },
], [
  ["querySelectorAll"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucXVlcnlTZWxlY3RvckFsbChfYVN0cmluZyk7CgkJPgoJfQ==",
  function (_self, _aString) {
    return _self.querySelectorAll(_aString);
  },
], [
  ["styleSheetList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gWy4uLl9zZWxmLnN0eWxlU2hlZXRzXTsKCQk+Cgl9",
  function (_self) {
    return [..._self.styleSheets];
  },
], [
  ["styleSheets"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3R5bGVTaGVldHM7CgkJPgoJfQ==",
  function (_self) {
    return _self.styleSheets;
  },
], [
  ["timeline"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGltZWxpbmU7CgkJPgoJfQ==",
  function (_self) {
    return _self.timeline;
  },
], [
  ["visibilityState"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudmlzaWJpbGl0eVN0YXRlOwoJCT4KCX0=",
  function (_self) {
    return _self.visibilityState;
  },
]]);
_declareMethodList_3(["String"], "DocumentObjectModel", [[
  ["createElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLndpbmRvdy5kb2N1bWVudC5jcmVhdGVFbGVtZW50KHNlbGYpCgl9",
  function (_self) {
    return _createElement_2(_document_1(_window_1(_system)), _self);
  },
], [
  ["createElement"],
  ["self", "attributeDictionary"],
  "eyA6c2VsZiA6YXR0cmlidXRlRGljdGlvbmFyeSB8CgkJc3lzdGVtLndpbmRvdy5kb2N1bWVudC5jcmVhdGVFbGVtZW50KHNlbGYsIGF0dHJpYnV0ZURpY3Rpb25hcnkpCgl9",
  function (_self, _attributeDictionary) {
    return _createElement_3(
      _document_1(_window_1(_system)),
      _self,
      _attributeDictionary,
    );
  },
], [
  ["getElementById"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLndpbmRvdy5kb2N1bWVudC5nZXRFbGVtZW50QnlJZChzZWxmKQoJfQ==",
  function (_self) {
    return _getElementById_2(_document_1(_window_1(_system)), _self);
  },
], [
  ["querySelector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLndpbmRvdy5kb2N1bWVudC5xdWVyeVNlbGVjdG9yKHNlbGYpCgl9",
  function (_self) {
    return _querySelector_2(_document_1(_window_1(_system)), _self);
  },
]]);
_declareTrait_2("@DOMMatrixReadOnly", "DocumentObjectModel");
_declareMethodList_3(["@DOMMatrixReadOnly"], "DocumentObjectModel", [[
  ["is2D"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaXMyRDsKCQk+Cgl9",
  function (_self) {
    return _self.is2D;
  },
], [
  ["isIdentity"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaXNJZGVudGl0eTsKCQk+Cgl9",
  function (_self) {
    return _self.isIdentity;
  },
], [
  ["transformPoint"],
  ["self", "point"],
  "eyA6c2VsZiA6cG9pbnQgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnRyYW5zZm9ybVBvaW50KF9wb2ludCk7CgkJPgoJfQ==",
  function (_self, _point) {
    return _self.transformPoint(_point);
  },
]]);
_declareTrait_2("@DOMPointReadOnly", "DocumentObjectModel");
_declareMethodList_3(["@DOMPointReadOnly"], "DocumentObjectModel", [[
  ["matrixTransform"],
  ["self", "matrix"],
  "eyA6c2VsZiA6bWF0cml4IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5tYXRyaXhUcmFuc2Zvcm0oX21hdHJpeCk7CgkJPgoJfQ==",
  function (_self, _matrix) {
    return _self.matrixTransform(_matrix);
  },
], [
  ["w"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudzsKCQk+Cgl9",
  function (_self) {
    return _self.w;
  },
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYueDsKCQk+Cgl9",
  function (_self) {
    return _self.x;
  },
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYueTsKCQk+Cgl9",
  function (_self) {
    return _self.y;
  },
], [
  ["z"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuejsKCQk+Cgl9",
  function (_self) {
    return _self.z;
  },
]]);
_declareTrait_2("@Element", "DocumentObjectModel");
_declareMethodList_3(["@Element"], "DocumentObjectModel", [[
  ["append"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmFwcGVuZCguLi5fYUxpc3QpOwoJCT4KCX0=",
  function (_self, _aList) {
    return _self.append(..._aList);
  },
], [
  ["attributes"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYXR0cmlidXRlczsKCQk+Cgl9",
  function (_self) {
    return _self.attributes;
  },
], [
  ["childElementCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2hpbGRFbGVtZW50Q291bnQ7CgkJPgoJfQ==",
  function (_self) {
    return _self.childElementCount;
  },
], [
  ["children"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2hpbGRyZW47CgkJPgoJfQ==",
  function (_self) {
    return _self.children;
  },
], [
  ["classList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xhc3NBcnJheTsKCQk+Cgl9",
  function (_self) {
    return _self.classArray;
  },
], [
  ["className"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xhc3NOYW1lOwoJCT4KCX0=",
  function (_self) {
    return _self.className;
  },
], [
  ["classNameMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xhc3NOYW1lID0gX2FTdHJpbmc7CgkJPgoJfQ==",
  function (_self, _aString) {
    return _self.className = _aString;
  },
], [
  ["getAttribute"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0QXR0cmlidXRlKF9uYW1lKTsKCQk+Cgl9",
  function (_self, _name) {
    return _self.getAttribute(_name);
  },
], [
  ["getBoundingClientRect"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.getBoundingClientRect();
  },
], [
  ["hasPointerCapture"],
  ["self", "pointerId"],
  "eyA6c2VsZiA6cG9pbnRlcklkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5oYXNQb2ludGVyQ2FwdHVyZShwb2ludGVySWQpOwoJCT4KCX0=",
  function (_self, _pointerId) {
    return _self.hasPointerCapture(pointerId);
  },
], [
  ["id"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaWQ7CgkJPgoJfQ==",
  function (_self) {
    return _self.id;
  },
], [
  ["innerHtml"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW5uZXJIVE1MOwoJCT4KCX0=",
  function (_self) {
    return _self.innerHTML;
  },
], [
  ["innerHtmlMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW5uZXJIVE1MID0gX2FTdHJpbmc7CgkJPgoJfQ==",
  function (_self, _aString) {
    return _self.innerHTML = _aString;
  },
], [
  ["insertAdjacentElement"],
  ["self", "position", "element"],
  "eyA6c2VsZiA6cG9zaXRpb24gOmVsZW1lbnQgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmluc2VydEFkamFjZW50RWxlbWVudChfcG9zaXRpb24sIF9lbGVtZW50KTsKCQk+Cgl9",
  function (_self, _position, _element) {
    return _self.insertAdjacentElement(_position, _element);
  },
], [
  ["insertAdjacentHtml"],
  ["self", "position", "text"],
  "eyA6c2VsZiA6cG9zaXRpb24gOnRleHQgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmluc2VydEFkamFjZW50SFRNTChfcG9zaXRpb24sIF90ZXh0KTsKCQk+Cgl9",
  function (_self, _position, _text) {
    return _self.insertAdjacentHTML(_position, _text);
  },
], [
  ["insertAdjacentText"],
  ["self", "where", "data"],
  "eyA6c2VsZiA6d2hlcmUgOmRhdGEgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmluc2VydEFkamFjZW50VGV4dChfd2hlcmUsIF9kYXRhKTsKCQk+Cgl9",
  function (_self, _where, _data) {
    return _self.insertAdjacentText(_where, _data);
  },
], [
  ["localName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubG9jYWxOYW1lOwoJCT4KCX0=",
  function (_self) {
    return _self.localName;
  },
], [
  ["matches"],
  ["self", "selectors"],
  "eyA6c2VsZiA6c2VsZWN0b3JzIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5tYXRjaGVzKF9zZWxlY3RvcnMpOwoJCT4KCX0=",
  function (_self, _selectors) {
    return _self.matches(_selectors);
  },
], [
  ["nextElementSibling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubmV4dEVsZW1lbnRTaWJsaW5nOwoJCT4KCX0=",
  function (_self) {
    return _self.nextElementSibling;
  },
], [
  ["outerHtml"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYub3V0ZXJIVE1MOwoJCT4KCX0=",
  function (_self) {
    return _self.outerHTML;
  },
], [
  ["outerHtmlMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYub3V0ZXJIVE1MID0gX2FTdHJpbmc7CgkJPgoJfQ==",
  function (_self, _aString) {
    return _self.outerHTML = _aString;
  },
], [
  ["previousElementSibling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucHJldmlvdXNFbGVtZW50U2libGluZzsKCQk+Cgl9",
  function (_self) {
    return _self.previousElementSibling;
  },
], [
  ["releasePointerCapture"],
  ["self", "pointerId"],
  "eyA6c2VsZiA6cG9pbnRlcklkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5yZWxlYXNlUG9pbnRlckNhcHR1cmUoX3BvaW50ZXJJZCk7CgkJPgoJfQ==",
  function (_self, _pointerId) {
    return _self.releasePointerCapture(_pointerId);
  },
], [
  ["remove"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVtb3ZlKCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.remove();
  },
], [
  ["removeAllChildrenInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGlsZHJlbi5odG1sQ29sbGVjdGlvblRvTGlzdC5kbyB7IDplYWNoIHwKCQkJZWFjaC5yZW1vdmUKCQl9Cgl9",
  function (_self) {
    return _do_2(_htmlCollectionToList_1(_children_1(_self)), function (_each) {
      return _remove_1(_each);
    });
  },
], [
  ["removeAttribute"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVtb3ZlQXR0cmlidXRlKF9hU3RyaW5nKTsKCQk+Cgl9",
  function (_self, _aString) {
    return _self.removeAttribute(_aString);
  },
], [
  ["setAttribute"],
  ["self", "name", "value"],
  "eyA6c2VsZiA6bmFtZSA6dmFsdWUgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnNldEF0dHJpYnV0ZShfbmFtZSwgX3ZhbHVlKTsKCQk+Cgl9",
  function (_self, _name, _value) {
    return _self.setAttribute(_name, _value);
  },
], [
  ["setAttributeNS"],
  ["self", "namespace", "name", "value"],
  "eyA6c2VsZiA6bmFtZXNwYWNlIDpuYW1lIDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2V0QXR0cmlidXRlTlMoX25hbWVzcGFjZSwgX25hbWUsIF92YWx1ZSk7CgkJPgoJfQ==",
  function (_self, _namespace, _name, _value) {
    return _self.setAttributeNS(_namespace, _name, _value);
  },
], [
  ["setAttributes"],
  ["self", "aDictionary"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgfAoJCWFEaWN0aW9uYXJ5LndpdGhJbmRleERvIHsgOnZhbHVlIDprZXkgfAoJCQlzZWxmLnNldEF0dHJpYnV0ZShrZXksIHZhbHVlKQoJCX0KCX0=",
  function (_self, _aDictionary) {
    return _withIndexDo_2(_aDictionary, function (_value, _key) {
      return _setAttribute_3(_self, _key, _value);
    });
  },
], [
  ["setAttributesNS"],
  ["self", "namespace", "aDictionary"],
  "eyA6c2VsZiA6bmFtZXNwYWNlIDphRGljdGlvbmFyeSB8CgkJYURpY3Rpb25hcnkud2l0aEluZGV4RG8geyA6dmFsdWUgOmtleSB8CgkJCXNlbGYuc2V0QXR0cmlidXRlTlMobmFtZXNwYWNlLCBrZXksIHZhbHVlKQoJCX0KCX0=",
  function (_self, _namespace, _aDictionary) {
    return _withIndexDo_2(_aDictionary, function (_value, _key) {
      return _setAttributeNS_4(_self, _namespace, _key, _value);
    });
  },
], [
  ["setPointerCapture"],
  ["self", "pointerId"],
  "eyA6c2VsZiA6cG9pbnRlcklkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5zZXRQb2ludGVyQ2FwdHVyZShfcG9pbnRlcklkKTsKCQk+Cgl9",
  function (_self, _pointerId) {
    return _self.setPointerCapture(_pointerId);
  },
], [
  ["tagName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGFnTmFtZTsKCQk+Cgl9",
  function (_self) {
    return _self.tagName;
  },
]]);
_declareTrait_2("@HtmlCollection", "DocumentObjectModel");
_declareMethodList_3(["@HtmlCollection"], "DocumentObjectModel", [[
  ["List", "htmlCollectionToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gQXJyYXkuZnJvbShfc2VsZik7CgkJPgoJfQ==",
  function (_self) {
    return Array.from(_self);
  },
], [
  ["at"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkvKiBPbmUtaW5kZXhlZCAqLwoJCXNlbGYuaXRlbShhbkludGVnZXIgLSAxKQoJfQ==",
  function (_self, _anInteger) {
    return _item_2(_self, _hyphenMinus_2(_anInteger, 1n));
  },
], [
  ["item"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5pdGVtKF9hbkludGVnZXIpOwoJCT4KCX0=",
  function (_self, _anInteger) {
    return _self.item(_anInteger);
  },
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGVuZ3RoOwoJCT4KCX0=",
  function (_self) {
    return _self.length;
  },
], [
  ["namedItem"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubmFtZWRJdGVtKF9hU3RyaW5nKTsKCQk+Cgl9",
  function (_self, _aString) {
    return _self.namedItem(_aString);
  },
]]);
_declareTrait_2("@HtmlElement", "DocumentObjectModel");
_declareMethodList_3(["@HtmlElement"], "DocumentObjectModel", [[
  ["accessKey"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYWNjZXNzS2V5OwoJCT4KCX0=",
  function (_self) {
    return _self.accessKey;
  },
], [
  ["accessKeyMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYWNjZXNzS2V5ID0gX2FTdHJpbmc7CgkJPgoJfQ==",
  function (_self, _aString) {
    return _self.accessKey = _aString;
  },
], [
  ["blur"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYmx1cigpOwoJCT4KCX0=",
  function (_self) {
    return _self.blur();
  },
], [
  ["click"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xpY2soKTsKCQk+Cgl9",
  function (_self) {
    return _self.click();
  },
], [
  ["computedStyle"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gZ2xvYmFsVGhpcy5nZXRDb21wdXRlZFN0eWxlKF9zZWxmKTsKCQk+Cgl9",
  function (_self) {
    return globalThis.getComputedStyle(_self);
  },
], [
  ["contentEditable"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29udGVudEVkaXRhYmxlOwoJCT4KCX0=",
  function (_self) {
    return _self.contentEditable;
  },
], [
  ["contentEditableMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29udGVudEVkaXRhYmxlID0gX2FTdHJpbmc7CgkJPgoJfQ==",
  function (_self, _aString) {
    return _self.contentEditable = _aString;
  },
], [
  ["crossOrigin"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogVmFsaWQgYXQgPGF1ZGlvPiwgPGltZz4sIDxsaW5rPiwgPHNjcmlwdD4sIGFuZCA8dmlkZW8+ICovCgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY3Jvc3NvcmlnaW47CgkJPgoJfQ==",
  function (_self) {
    return _self.crossorigin;
  },
], [
  ["crossOriginMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY3Jvc3NvcmlnaW4gPSBfYVN0cmluZzsKCQk+Cgl9",
  function (_self, _aString) {
    return _self.crossorigin = _aString;
  },
], [
  ["focus"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZm9jdXMob3B0aW9ucyk7CgkJPgoJfQ==",
  function (_self, _options) {
    return _self.focus(options);
  },
], [
  ["focus"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZm9jdXMoKTsKCQk+Cgl9",
  function (_self) {
    return _self.focus();
  },
], [
  ["innerText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW5uZXJUZXh0OwoJCT4KCX0=",
  function (_self) {
    return _self.innerText;
  },
], [
  ["innerTextMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW5uZXJUZXh0ID0gX2FTdHJpbmc7CgkJPgoJfQ==",
  function (_self, _aString) {
    return _self.innerText = _aString;
  },
], [
  ["isContentEditable"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaXNDb250ZW50RWRpdGFibGU7CgkJPgoJfQ==",
  function (_self) {
    return _self.isContentEditable;
  },
], [
  ["isHtmlElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  function (_self) {
    return true;
  },
], [
  ["style"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3R5bGU7CgkJPgoJfQ==",
  function (_self) {
    return _self.style;
  },
], [
  ["tabIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGFiSW5kZXg7CgkJPgoJfQ==",
  function (_self) {
    return _self.tabIndex;
  },
], [
  ["tabIndexMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi50YWJJbmRleCA9IF9hbkludGVnZXI7CgkJPgoJfQ==",
  function (_self, _anInteger) {
    return _self.tabIndex = _anInteger;
  },
], [
  ["title"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGl0bGU7CgkJPgoJfQ==",
  function (_self) {
    return _self.title;
  },
], [
  ["titleMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGl0bGUgPSBfYVN0cmluZzsKCQk+Cgl9",
  function (_self, _aString) {
    return _self.title = _aString;
  },
]]);
_declareMethodList_3(["@Object"], "DocumentObjectModel", [[
  ["isHtmlElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  function (_self) {
    return false;
  },
]]);
_declareTrait_2("@MouseEvent", "DocumentObjectModel");
_declareMethodList_3(["@MouseEvent"], "DocumentObjectModel", [[
  ["buttons"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYnV0dG9uczsKCQk+Cgl9",
  function (_self) {
    return _self.buttons;
  },
], [
  ["clientX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xpZW50WDsKCQk+Cgl9",
  function (_self) {
    return _self.clientX;
  },
], [
  ["clientY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xpZW50WTsKCQk+Cgl9",
  function (_self) {
    return _self.clientY;
  },
], [
  ["layerX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGF5ZXJYOwoJCT4KCX0=",
  function (_self) {
    return _self.layerX;
  },
], [
  ["layerY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGF5ZXJZOwoJCT4KCX0=",
  function (_self) {
    return _self.layerY;
  },
], [
  ["movementX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubW92ZW1lbnRYOwoJCT4KCX0=",
  function (_self) {
    return _self.movementX;
  },
], [
  ["movementY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubW92ZW1lbnRZOwoJCT4KCX0=",
  function (_self) {
    return _self.movementY;
  },
], [
  ["offsetX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYub2Zmc2V0WDsKCQk+Cgl9",
  function (_self) {
    return _self.offsetX;
  },
], [
  ["offsetY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYub2Zmc2V0WTsKCQk+Cgl9",
  function (_self) {
    return _self.offsetY;
  },
], [
  ["pageX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucGFnZVg7CgkJPgoJfQ==",
  function (_self) {
    return _self.pageX;
  },
], [
  ["pageY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucGFnZVk7CgkJPgoJfQ==",
  function (_self) {
    return _self.pageY;
  },
], [
  ["screenX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2NyZWVuWDsKCQk+Cgl9",
  function (_self) {
    return _self.screenX;
  },
], [
  ["screenY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2NyZWVuWTsKCQk+Cgl9",
  function (_self) {
    return _self.screenY;
  },
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYueDsKCQk+Cgl9",
  function (_self) {
    return _self.x;
  },
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYueTsKCQk+Cgl9",
  function (_self) {
    return _self.y;
  },
]]);
_declareTrait_2("@Node", "DocumentObjectModel");
_declareMethodList_3(["@Node"], "DocumentObjectModel", [[
  ["appendChild"],
  ["self", "aChild"],
  "eyA6c2VsZiA6YUNoaWxkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5hcHBlbmRDaGlsZChfYUNoaWxkKTsKCQk+Cgl9",
  function (_self, _aChild) {
    return _self.appendChild(_aChild);
  },
], [
  ["appendChildren"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWFMaXN0LmRvIHsgOmVhY2ggfAoJCQlzZWxmLmFwcGVuZENoaWxkKGVhY2gpCgkJfQoJfQ==",
  function (_self, _aList) {
    return _do_2(_aList, function (_each) {
      return _appendChild_2(_self, _each);
    });
  },
], [
  ["childNodes"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2hpbGROb2RlczsKCQk+Cgl9",
  function (_self) {
    return _self.childNodes;
  },
], [
  ["cloneNode"],
  ["self", "deep"],
  "eyA6c2VsZiA6ZGVlcCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xvbmVOb2RlKF9kZWVwKTsKCQk+Cgl9",
  function (_self, _deep) {
    return _self.cloneNode(_deep);
  },
], [
  ["firstChild"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZmlyc3RDaGlsZDsKCQk+Cgl9",
  function (_self) {
    return _self.firstChild;
  },
], [
  ["isAllWhiteSpace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50ZXh0Q29udGVudC5pc0FsbFdoaXRlU3BhY2UKCX0=",
  function (_self) {
    return _isAllWhiteSpace_1(_textContent_1(_self));
  },
], [
  ["isAttribute"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub2RlVHlwZSA9IDIKCX0=",
  function (_self) {
    return _equalsSign_2(_nodeType_1(_self), 2n);
  },
], [
  ["isCData"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub2RlVHlwZSA9IDQKCX0=",
  function (_self) {
    return _equalsSign_2(_nodeType_1(_self), 4n);
  },
], [
  ["isComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub2RlVHlwZSA9IDgKCX0=",
  function (_self) {
    return _equalsSign_2(_nodeType_1(_self), 8n);
  },
], [
  ["isCommentOrWhiteSpace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NvbW1lbnQgfCB7CgkJCXNlbGYuaXNUZXh0ICYgewoJCQkJc2VsZi5pc0FsbFdoaXRlU3BhY2UKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _verticalLine_2(_isComment_1(_self), function () {
      return _ampersand_2(_isText_1(_self), function () {
        return _isAllWhiteSpace_1(_self);
      });
    });
  },
], [
  ["isElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub2RlVHlwZSA9IDEKCX0=",
  function (_self) {
    return _equalsSign_2(_nodeType_1(_self), 1n);
  },
], [
  ["isText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub2RlVHlwZSA9IDMKCX0=",
  function (_self) {
    return _equalsSign_2(_nodeType_1(_self), 3n);
  },
], [
  ["nextSibling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubmV4dFNpYmxpbmc7CgkJPgoJfQ==",
  function (_self) {
    return _self.nextSibling;
  },
], [
  ["nodeType"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubm9kZVR5cGU7CgkJPgoJfQ==",
  function (_self) {
    return _self.nodeType;
  },
], [
  ["nodeValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubm9kZVZhbHVlOwoJCT4KCX0=",
  function (_self) {
    return _self.nodeValue;
  },
], [
  ["normalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubm9ybWFsaXplKCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.normalize();
  },
], [
  ["parentElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucGFyZW50RWxlbWVudDsKCQk+Cgl9",
  function (_self) {
    return _self.parentElement;
  },
], [
  ["parentNode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucGFyZW50Tm9kZTsKCQk+Cgl9",
  function (_self) {
    return _self.parentNode;
  },
], [
  ["previousSibling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucHJldmlvdXNTaWJsaW5nOwoJCT4KCX0=",
  function (_self) {
    return _self.previousSibling;
  },
], [
  ["textContent"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGV4dENvbnRlbnQ7CgkJPgoJfQ==",
  function (_self) {
    return _self.textContent;
  },
], [
  ["textContentMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGV4dENvbnRlbnQgPSBfYVN0cmluZzsKCQk+Cgl9",
  function (_self, _aString) {
    return _self.textContent = _aString;
  },
]]);
_declareTrait_2("@StyleSheet", "DocumentObjectModel");
_declareMethodList_3(["@StyleSheet"], "DocumentObjectModel", [[
  ["href"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaHJlZjsKCQk+Cgl9",
  function (_self) {
    return _self.href;
  },
], [
  ["title"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGl0bGU7CgkJPgoJfQ==",
  function (_self) {
    return _self.title;
  },
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHlwZTsKCQk+Cgl9",
  function (_self) {
    return _self.type;
  },
]]);
_declareTrait_2("@Text", "DocumentObjectModel");
_declareMethodList_3(["@Text"], "DocumentObjectModel", [[
  ["assignedSlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYXNzaWduZWRTbG90OwoJCT4KCX0=",
  function (_self) {
    return _self.assignedSlot;
  },
], [
  ["splitText"],
  ["self", "offset"],
  "eyA6c2VsZiA6b2Zmc2V0IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5zcGxpdFRleHQoX29mZnNldCk7CgkJPgoJfQ==",
  function (_self, _offset) {
    return _self.splitText(_offset);
  },
], [
  ["wholeText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYud2hvbGVUZXh0OwoJCT4KCX0=",
  function (_self) {
    return _self.wholeText;
  },
]]);
_declareTrait_2("@UiEvent", "DocumentObjectModel");
_declareMethodList_3(["@UiEvent"], "DocumentObjectModel", []);
_declareType_6(
  "Attr",
  true,
  "DocumentObjectModel",
  ["@Object", "@Node"],
  [],
  null,
);
_declareMethodList_3(["Attr"], "DocumentObjectModel", [[
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubmFtZTsKCQk+Cgl9",
  function (_self) {
    return _self.name;
  },
], [
  ["ownerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYub3duZXJFbGVtZW50OwoJCT4KCX0=",
  function (_self) {
    return _self.ownerElement;
  },
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudmFsdWU7CgkJPgoJfQ==",
  function (_self) {
    return _self.value;
  },
]]);
_declareType_6(
  "CanvasGradient",
  true,
  "DocumentObjectModel",
  ["@Object"],
  [],
  null,
);
_declareMethodList_3(["CanvasGradient"], "DocumentObjectModel", []);
_declareType_6(
  "CanvasPattern",
  true,
  "DocumentObjectModel",
  ["@Object"],
  [],
  null,
);
_declareMethodList_3(["CanvasPattern"], "DocumentObjectModel", []);
_declareType_6(
  "CanvasRenderingContext2D",
  true,
  "DocumentObjectModel",
  ["@Object"],
  [],
  null,
);
_declareMethodList_3(["CanvasRenderingContext2D"], "DocumentObjectModel", [[
  ["arcTo"],
  ["self", "x1", "y1", "x2", "y2", "radius"],
  "eyA6c2VsZiA6eDEgOnkxIDp4MiA6eTIgOnJhZGl1cyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYXJjVG8oX3gxLCBfeTEsIF94MiwgX3kyLCBfcmFkaXVzKTsKCQk+Cgl9",
  function (_self, _x1, _y1, _x2, _y2, _radius) {
    return _self.arcTo(_x1, _y1, _x2, _y2, _radius);
  },
], [
  ["ellipse"],
  [
    "self",
    "x",
    "y",
    "radiusX",
    "radiusY",
    "rotation",
    "startAngle",
    "endAngle",
  ],
  "eyA6c2VsZiA6eCA6eSA6cmFkaXVzWCA6cmFkaXVzWSA6cm90YXRpb24gOnN0YXJ0QW5nbGUgOmVuZEFuZ2xlIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5lbGxpcHNlKF94LCBfeSwgX3JhZGl1c1gsIF9yYWRpdXNZLCBfcm90YXRpb24sIF9zdGFydEFuZ2xlLCBfZW5kQW5nbGUpOwoJCT4KCX0=",
  function (
    _self,
    _x,
    _y,
    _radiusX,
    _radiusY,
    _rotation,
    _startAngle,
    _endAngle,
  ) {
    return _self.ellipse(
      _x,
      _y,
      _radiusX,
      _radiusY,
      _rotation,
      _startAngle,
      _endAngle,
    );
  },
], [
  ["fill"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZmlsbCgpOwoJCT4KCX0=",
  function (_self) {
    return _self.fill();
  },
], [
  ["fillStyle"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZmlsbFN0eWxlOwoJCT4KCX0=",
  function (_self) {
    return _self.fillStyle;
  },
], [
  ["fillStyleMutateInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmZpbGxTdHlsZSA9IF9hbk9iamVjdDsKCQk+Cgl9",
  function (_self, _anObject) {
    return _self.fillStyle = _anObject;
  },
], [
  ["moveTo"],
  ["self", "x", "y"],
  "eyA6c2VsZiA6eCA6eSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubW92ZVRvKF94LCBfeSk7CgkJPgoJfQ==",
  function (_self, _x, _y) {
    return _self.moveTo(_x, _y);
  },
], [
  ["rotate"],
  ["self", "angle"],
  "eyA6c2VsZiA6YW5nbGUgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnJvdGF0ZShfYW5nbGUpOwoJCT4KCX0=",
  function (_self, _angle) {
    return _self.rotate(_angle);
  },
], [
  ["transform"],
  ["self", "a", "b", "c", "d", "e", "f"],
  "eyA6c2VsZiA6YSA6YiA6YyA6ZCA6ZSA6ZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHJhbnNmb3JtKF9hLCBfYiwgX2MsIF9kLCBfZSwgX2YpOwoJCT4KCX0=",
  function (_self, _a, _b, _c, _d, _e, _f) {
    return _self.transform(_a, _b, _c, _d, _e, _f);
  },
], [
  ["translate"],
  ["self", "x", "y"],
  "eyA6c2VsZiA6eCA6eSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHJhbnNsYXRlKF94LCBfeSk7CgkJPgoJfQ==",
  function (_self, _x, _y) {
    return _self.translate(_x, _y);
  },
]]);
_declareType_6(
  "ClipboardEvent",
  true,
  "DocumentObjectModel",
  ["@Object", "@Event"],
  [],
  null,
);
_declareMethodList_3(["ClipboardEvent"], "DocumentObjectModel", [[
  ["clipboardData"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xpcGJvYXJkRGF0YTsKCQk+Cgl9",
  function (_self) {
    return _self.clipboardData;
  },
]]);
_declareType_6(
  "CSSFontFaceRule",
  true,
  "DocumentObjectModel",
  ["@Object", "@CssRule"],
  [],
  null,
);
_declareMethodList_3(["CSSFontFaceRule"], "DocumentObjectModel", [[
  ["style"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3R5bGU7CgkJPgoJfQ==",
  function (_self) {
    return _self.style;
  },
]]);
_declareType_6(
  "CSSRuleList",
  true,
  "DocumentObjectModel",
  ["@Object"],
  [],
  null,
);
_declareMethodList_3(["CSSRuleList"], "DocumentObjectModel", [[
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCS8qIE9uZS1pbmRleGVkICovCgkJc2VsZi5pdGVtKGluZGV4IC0gMSkKCX0=",
  function (_self, _index) {
    return _item_2(_self, _hyphenMinus_2(_index, 1n));
  },
], [
  ["item"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLml0ZW0oX2luZGV4KTsKCQk+Cgl9",
  function (_self, _index) {
    return _self.item(_index);
  },
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGVuZ3RoOwoJCT4KCX0=",
  function (_self) {
    return _self.length;
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sZW5ndGgKCX0=",
  function (_self) {
    return _length_1(_self);
  },
]]);
_declareType_6(
  "CSSStyleDeclaration",
  true,
  "DocumentObjectModel",
  ["@Object", "@CssProperties"],
  [],
  null,
);
_declareMethodList_3(["CSSStyleDeclaration"], "DocumentObjectModel", []);
_declareType_6(
  "CSS2Properties",
  true,
  "DocumentObjectModel",
  ["@Object", "@CssProperties"],
  [],
  null,
);
_declareMethodList_3(["CSS2Properties"], "DocumentObjectModel", []);
_declareType_6(
  "CSSStyleRule",
  true,
  "DocumentObjectModel",
  ["@Object", "@CssRule"],
  [],
  null,
);
_declareMethodList_3(["CSSStyleRule"], "DocumentObjectModel", []);
_declareType_6(
  "CSSStyleSheet",
  true,
  "DocumentObjectModel",
  ["@Object", "@StyleSheet"],
  [],
  null,
);
_declareMethodList_3(["CSSStyleSheet"], "DocumentObjectModel", [[
  ["cssRuleList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gWy4uLl9zZWxmLmNzc1J1bGVzXTsKCQk+Cgl9",
  function (_self) {
    return [..._self.cssRules];
  },
], [
  ["cssRules"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY3NzUnVsZXM7CgkJPgoJfQ==",
  function (_self) {
    return _self.cssRules;
  },
], [
  ["deleteRule"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmRlbGV0ZVJ1bGUoX2luZGV4KTsKCQk+Cgl9",
  function (_self, _index) {
    return _self.deleteRule(_index);
  },
], [
  ["insertRule"],
  ["self", "rule", "index"],
  "eyA6c2VsZiA6cnVsZSA6aW5kZXggfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmluc2VydFJ1bGUoX3J1bGUsIF9pbmRleCk7CgkJPgoJfQ==",
  function (_self, _rule, _index) {
    return _self.insertRule(_rule, _index);
  },
], [
  ["insertRule"],
  ["self", "rule"],
  "eyA6c2VsZiA6cnVsZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW5zZXJ0UnVsZShfcnVsZSk7CgkJPgoJfQ==",
  function (_self, _rule) {
    return _self.insertRule(_rule);
  },
], [
  ["replace"],
  ["self", "text"],
  "eyA6c2VsZiA6dGV4dCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVwbGFjZShfdGV4dCk7CgkJPgoJfQ==",
  function (_self, _text) {
    return _self.replace(_text);
  },
], [
  ["replaceSync"],
  ["self", "text"],
  "eyA6c2VsZiA6dGV4dCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVwbGFjZVN5bmMoX3RleHQpOwoJCT4KCX0=",
  function (_self, _text) {
    return _self.replaceSync(_text);
  },
]]);
_declareMethodList_3(["Void"], "DocumentObjectModel", [[
  ["CssStyleSheet"],
  [],
  "ewoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIG5ldyBDU1NTdHlsZVNoZWV0KCk7CgkJPgoJfQ==",
  function () {
    return new CSSStyleSheet();
  },
]]);
_declareMethodList_3(["Record"], "DocumentObjectModel", [[
  ["CssStyleSheet"],
  ["options"],
  "eyA6b3B0aW9ucyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IENTU1N0eWxlU2hlZXQoX29wdGlvbnMpOwoJCT4KCX0=",
  function (_options) {
    return new CSSStyleSheet(_options);
  },
]]);
_declareType_6(
  "CustomEvent",
  true,
  "DocumentObjectModel",
  ["@Object", "@Event"],
  [],
  null,
);
_declareMethodList_3(["CustomEvent"], "DocumentObjectModel", [[
  ["detail"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZGV0YWlsOwoJCT4KCX0=",
  function (_self) {
    return _self.detail;
  },
]]);
_declareType_6(
  "DataTransfer",
  true,
  "DocumentObjectModel",
  ["@Object"],
  [],
  null,
);
_declareMethodList_3(["DataTransfer"], "DocumentObjectModel", [[
  ["getData"],
  ["self", "format"],
  "eyA6c2VsZiA6Zm9ybWF0IHwgIDxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmdldERhdGEoX2Zvcm1hdCk7CgkJPgoJfQ==",
  function (_self, _format) {
    return _self.getData(_format);
  },
]]);
_declareMethodList_3(["String"], "DocumentObjectModel", [[
  ["CustomEvent"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEN1c3RvbUV2ZW50KF9zZWxmLCBfb3B0aW9ucyk7CgkJPgoJfQ==",
  function (_self, _options) {
    return new CustomEvent(_self, _options);
  },
]]);
_declareType_6(
  "DocumentFragment",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node"],
  [],
  null,
);
_declareMethodList_3(["DocumentFragment"], "DocumentObjectModel", []);
_declareType_6(
  "DocumentTimeline",
  true,
  "DocumentObjectModel",
  ["@Object", "@AnimationTimeline"],
  [],
  null,
);
_declareMethodList_3(["DocumentTimeline"], "DocumentObjectModel", []);
_declareType_6(
  "DOMMatrix",
  true,
  "DocumentObjectModel",
  ["@Object", "@DOMMatrixReadOnly"],
  [],
  null,
);
_declareMethodList_3(["DOMMatrix"], "DocumentObjectModel", []);
_declareType_6(
  "DOMMatrixReadOnly",
  true,
  "DocumentObjectModel",
  ["@Object", "@DOMMatrixReadOnly"],
  [],
  null,
);
_declareMethodList_3(["DOMMatrixReadOnly"], "DocumentObjectModel", []);
_declareMethodList_3(["List"], "DocumentObjectModel", [[
  ["DOMMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IERPTU1hdHJpeChfc2VsZik7CgkJPgoJfQ==",
  function (_self) {
    return new DOMMatrix(_self);
  },
], [
  ["DOMMatrixReadOnly"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IERPTU1hdHJpeFJlYWRPbmx5KF9zZWxmKTsKCQk+Cgl9",
  function (_self) {
    return new DOMMatrixReadOnly(_self);
  },
]]);
_declareType_6("DOMParser", true, "DocumentObjectModel", ["@Object"], [], null);
_declareMethodList_3(["DOMParser"], "DocumentObjectModel", [[
  ["parseFromString"],
  ["self", "aString", "mimeType"],
  "eyA6c2VsZiA6YVN0cmluZyA6bWltZVR5cGUgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnBhcnNlRnJvbVN0cmluZyhfYVN0cmluZywgX21pbWVUeXBlKTsKCQk+Cgl9",
  function (_self, _aString, _mimeType) {
    return _self.parseFromString(_aString, _mimeType);
  },
]]);
_declareMethodList_3(["Void"], "DocumentObjectModel", [[
  ["DOMParser"],
  [],
  "ewoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIG5ldyBET01QYXJzZXIoKTsKCQk+Cgl9",
  function () {
    return new DOMParser();
  },
]]);
_declareType_6(
  "DOMPoint",
  true,
  "DocumentObjectModel",
  ["@Object", "@DOMPointReadOnly"],
  [],
  null,
);
_declareMethodList_3(["DOMPoint"], "DocumentObjectModel", []);
_declareType_6(
  "DOMPointReadOnly",
  true,
  "DocumentObjectModel",
  ["@Object", "@DOMPointReadOnly"],
  [],
  null,
);
_declareMethodList_3(["DOMPointReadOnly"], "DocumentObjectModel", []);
_declareMethodList_3(["Float"], "DocumentObjectModel", [[
  ["DOMPoint"],
  ["self", "y", "z", "w"],
  "eyA6c2VsZiA6eSA6eiA6dyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IERPTVBvaW50KF9zZWxmLCBfeSwgX3osIF93KTsKCQk+Cgl9",
  function (_self, _y, _z, _w) {
    return new DOMPoint(_self, _y, _z, _w);
  },
], [
  ["DOMPointReadOnly"],
  ["self", "y", "z", "w"],
  "eyA6c2VsZiA6eSA6eiA6dyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IERPTVBvaW50UmVhZE9ubHkoX3NlbGYsIF95LCBfeiwgX3cpOwoJCT4KCX0=",
  function (_self, _y, _z, _w) {
    return new DOMPointReadOnly(_self, _y, _z, _w);
  },
]]);
_declareMethodList_3(["Record"], "DocumentObjectModel", [[
  ["DOMPointReadOnly"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gRE9NUG9pbnRSZWFkT25seS5mcm9tUG9pbnQoX3NlbGYpOwoJCT4KCX0=",
  function (_self) {
    return DOMPointReadOnly.fromPoint(_self);
  },
]]);
_declareType_6(
  "DocumentRange",
  true,
  "DocumentObjectModel",
  ["@Object", "@AbstractRange"],
  [],
  null,
);
_declareMethodList_3(["DocumentRange"], "DocumentObjectModel", [[
  ["cloneRange"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xvbmVSYW5nZSgpOwoJCT4KCX0=",
  function (_self) {
    return _self.cloneRange();
  },
], [
  ["commonAncestorContainer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29tbW9uQW5jZXN0b3JDb250YWluZXI7CgkJPgoJfQ==",
  function (_self) {
    return _self.commonAncestorContainer;
  },
], [
  ["createContextualFragment"],
  ["self", "tagString"],
  "eyA6c2VsZiA6dGFnU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5jcmVhdGVDb250ZXh0dWFsRnJhZ21lbnQoX3RhZ1N0cmluZyk7CgkJPgoJfQ==",
  function (_self, _tagString) {
    return _self.createContextualFragment(_tagString);
  },
], [
  ["deleteContents"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZGVsZXRlQ29udGVudHMoKTsKCQk+Cgl9",
  function (_self) {
    return _self.deleteContents();
  },
], [
  ["endContainer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZW5kQ29udGFpbmVyOwoJCT4KCX0=",
  function (_self) {
    return _self.endContainer;
  },
], [
  ["endOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogT25lLWluZGV4ZWQgKi8KCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5lbmRPZmZzZXQgKyAxOwoJCT4KCX0=",
  function (_self) {
    return _self.endOffset + 1;
  },
], [
  ["insertNode"],
  ["self", "aNode"],
  "eyA6c2VsZiA6YU5vZGUgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmluc2VydE5vZGUoX2FOb2RlKTsKCQk+Cgl9",
  function (_self, _aNode) {
    return _self.insertNode(_aNode);
  },
], [
  ["isInTextAreaElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGFydENvbnRhaW5lci5pc0VsZW1lbnQgJiB7CgkJCXNlbGYuc3RhcnRDb250YWluZXIuY2hpbGROb2Rlc1tzZWxmLnN0YXJ0T2Zmc2V0XS5pc0hUTUxUZXh0QXJlYUVsZW1lbnQKCQl9Cgl9",
  function (_self) {
    return _ampersand_2(_isElement_1(_startContainer_1(_self)), function () {
      return _isHTMLTextAreaElement_1(
        _at_2(_childNodes_1(_startContainer_1(_self)), _startOffset_1(_self)),
      );
    });
  },
], [
  ["selectNodeContents"],
  ["self", "aNode"],
  "eyA6c2VsZiA6YU5vZGUgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnNlbGVjdE5vZGVDb250ZW50cyhfYU5vZGUpOwoJCT4KCX0=",
  function (_self, _aNode) {
    return _self.selectNodeContents(_aNode);
  },
], [
  ["setEnd"],
  ["self", "endNode", "endOffset"],
  "eyA6c2VsZiA6ZW5kTm9kZSA6ZW5kT2Zmc2V0IHwKCQkvKiBPbmUtaW5kZXhlZCAqLwoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnNldEVuZChfZW5kTm9kZSwgX2VuZE9mZnNldCAtIDEpOwoJCT4KCX0=",
  function (_self, _endNode, _endOffset) {
    return _self.setEnd(_endNode, _endOffset - 1);
  },
], [
  ["setStart"],
  ["self", "startNode", "startOffset"],
  "eyA6c2VsZiA6c3RhcnROb2RlIDpzdGFydE9mZnNldCB8CgkJLyogT25lLWluZGV4ZWQgKi8KCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5zZXRTdGFydChfc3RhcnROb2RlLCBfc3RhcnRPZmZzZXQgLSAxKTsKCQk+Cgl9",
  function (_self, _startNode, _startOffset) {
    return _self.setStart(_startNode, _startOffset - 1);
  },
], [
  ["startContainer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3RhcnRDb250YWluZXI7CgkJPgoJfQ==",
  function (_self) {
    return _self.startContainer;
  },
], [
  ["startOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogT25lLWluZGV4ZWQgKi8KCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5zdGFydE9mZnNldCArIDE7CgkJPgoJfQ==",
  function (_self) {
    return _self.startOffset + 1;
  },
], [
  ["toString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudG9TdHJpbmcoKTsKCQk+Cgl9",
  function (_self) {
    return _self.toString();
  },
]]);
_declareType_6("DOMRect", true, "DocumentObjectModel", ["@Object"], [], null);
_declareMethodList_3(["DOMRect"], "DocumentObjectModel", [[
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGVpZ2h0OwoJCT4KCX0=",
  function (_self) {
    return _self.height;
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyd4JyAneScgJ3dpZHRoJyAnaGVpZ2h0J10KCX0=",
  function (_self) {
    return ["x", "y", "width", "height"];
  },
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYud2lkdGg7CgkJPgoJfQ==",
  function (_self) {
    return _self.width;
  },
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYueDsKCQk+Cgl9",
  function (_self) {
    return _self.x;
  },
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYueTsKCQk+Cgl9",
  function (_self) {
    return _self.y;
  },
]]);
_declareType_6(
  "DOMTokenList",
  true,
  "DocumentObjectModel",
  ["@Object"],
  [],
  null,
);
_declareMethodList_3(["DOMTokenList"], "DocumentObjectModel", [[
  ["add"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYWRkKF9hU3RyaW5nKTsKCQk+Cgl9",
  function (_self, _aString) {
    return _self.add(_aString);
  },
], [
  ["contains"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29udGFpbnMoX2FTdHJpbmcpOwoJCT4KCX0=",
  function (_self, _aString) {
    return _self.contains(_aString);
  },
], [
  ["remove"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVtb3ZlKF9hU3RyaW5nKTsKCQk+Cgl9",
  function (_self, _aString) {
    return _self.remove(_aString);
  },
]]);
_declareType_6(
  "HTMLBodyElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLBodyElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLButtonElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLButtonElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLCanvasElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLCanvasElement"], "DocumentObjectModel", [[
  ["getContext"],
  ["self", "contextType", "contextAttributes"],
  "eyA6c2VsZiA6Y29udGV4dFR5cGUgOmNvbnRleHRBdHRyaWJ1dGVzIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5nZXRDb250ZXh0KF9jb250ZXh0VHlwZSwgX2NvbnRleHRBdHRyaWJ1dGVzKTsKCQk+Cgl9",
  function (_self, _contextType, _contextAttributes) {
    return _self.getContext(_contextType, _contextAttributes);
  },
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGVpZ2h0OwoJCT4KCX0=",
  function (_self) {
    return _self.height;
  },
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYud2lkdGg7CgkJPgoJfQ==",
  function (_self) {
    return _self.width;
  },
]]);
_declareType_6(
  "HTMLCollection",
  true,
  "DocumentObjectModel",
  ["@Object", "@HtmlCollection"],
  [],
  null,
);
_declareMethodList_3(["HTMLCollection"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLDialogElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLDialogElement"], "DocumentObjectModel", [[
  ["close"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xvc2UoKTsKCQk+Cgl9",
  function (_self) {
    return _self.close();
  },
], [
  ["show"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2hvdygpOwoJCT4KCX0=",
  function (_self) {
    return _self.show();
  },
], [
  ["showModal"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2hvd01vZGFsKCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.showModal();
  },
]]);
_declareType_6(
  "HTMLDetailsElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLDetailsElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLDivElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLDivElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLDocument",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement", "@Document"],
  [],
  null,
);
_declareMethodList_3(["HTMLDocument"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLHeadingElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLHeadingElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLHtmlElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLHtmlElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLImageElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLImageElement"], "DocumentObjectModel", [[
  ["alt"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudmFsdWU7CgkJPgoJfQ==",
  function (_self) {
    return _self.value;
  },
], [
  ["complete"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29tcGxldGU7CgkJPgoJfQ==",
  function (_self) {
    return _self.complete;
  },
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGVpZ2h0OwoJCT4KCX0=",
  function (_self) {
    return _self.height;
  },
], [
  ["src"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3JjOwoJCT4KCX0=",
  function (_self) {
    return _self.src;
  },
], [
  ["srcMutateInPlace"],
  ["self", "url"],
  "eyA6c2VsZiA6dXJsIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5zcmMgPSBfdXJsOwoJCT4KCX0=",
  function (_self, _url) {
    return _self.src = _url;
  },
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYud2lkdGg7CgkJPgoJfQ==",
  function (_self) {
    return _self.width;
  },
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYueDsKCQk+Cgl9",
  function (_self) {
    return _self.x;
  },
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYueTsKCQk+Cgl9",
  function (_self) {
    return _self.y;
  },
]]);
_declareMethodList_3(["Float"], "DocumentObjectModel", [[
  ["Image"],
  ["self", "height"],
  "eyA6c2VsZiA6aGVpZ2h0IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBuZXcgSW1hZ2UoX3NlbGYsIF9oZWlnaHQpOwoJCT4KCX0=",
  function (_self, _height) {
    return new Image(_self, _height);
  },
]]);
_declareType_6(
  "HTMLInputElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLInputElement"], "DocumentObjectModel", [[
  ["selectionEnd"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2VsZWN0aW9uRW5kOwoJCT4KCX0=",
  function (_self) {
    return _self.selectionEnd;
  },
], [
  ["selectionStart"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2VsZWN0aW9uU3RhcnQ7CgkJPgoJfQ==",
  function (_self) {
    return _self.selectionStart;
  },
], [
  ["setSelectionRange"],
  ["self", "selectionStart", "selectionEnd"],
  "eyA6c2VsZiA6c2VsZWN0aW9uU3RhcnQgOnNlbGVjdGlvbkVuZCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2V0U2VsZWN0aW9uUmFuZ2Uoc2VsZWN0aW9uU3RhcnQsIHNlbGVjdGlvbkVuZCk7CgkJPgoJfQ==",
  function (_self, _selectionStart, _selectionEnd) {
    return _self.setSelectionRange(selectionStart, selectionEnd);
  },
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHlwZTsKCQk+Cgl9",
  function (_self) {
    return _self.type;
  },
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudmFsdWU7CgkJPgoJfQ==",
  function (_self) {
    return _self.value;
  },
], [
  ["valueMutateInPlace"],
  ["self", "aValue"],
  "eyA6c2VsZiA6YVZhbHVlIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi52YWx1ZSA9IF9hVmFsdWU7CgkJPgoJfQ==",
  function (_self, _aValue) {
    return _self.value = _aValue;
  },
]]);
_declareType_6(
  "HTMLLIElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLLIElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLOptionsCollection",
  true,
  "DocumentObjectModel",
  ["@Object", "@HtmlCollection"],
  [],
  null,
);
_declareMethodList_3(["HTMLOptionsCollection"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLOptionElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLOptionElement"], "DocumentObjectModel", [[
  ["index"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW5kZXg7CgkJPgoJfQ==",
  function (_self) {
    return _self.index;
  },
], [
  ["label"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGFiZWw7CgkJPgoJfQ==",
  function (_self) {
    return _self.label;
  },
], [
  ["selected"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2VsZWN0ZWQ7CgkJPgoJfQ==",
  function (_self) {
    return _self.selected;
  },
], [
  ["text"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGV4dDsKCQk+Cgl9",
  function (_self) {
    return _self.text;
  },
], [
  ["textMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGV4dCA9IF9hU3RyaW5nOwoJCT4KCX0=",
  function (_self, _aString) {
    return _self.text = _aString;
  },
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudmFsdWU7CgkJPgoJfQ==",
  function (_self) {
    return _self.value;
  },
], [
  ["valueMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudmFsdWUgPSBfYVN0cmluZzsKCQk+Cgl9",
  function (_self, _aString) {
    return _self.value = _aString;
  },
]]);
_declareType_6(
  "HTMLParagraphElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLParagraphElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLPreElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLPreElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLSelectElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLSelectElement"], "DocumentObjectModel", [[
  ["add"],
  ["self", "item", "before"],
  "eyA6c2VsZiA6aXRlbSA6YmVmb3JlIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5hZGQoX2l0ZW0sIF9iZWZvcmUpOwoJCT4KCX0=",
  function (_self, _item, _before) {
    return _self.add(_item, _before);
  },
], [
  ["deselect"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZWxlY3RlZEluZGV4IDo9IC0xCgl9",
  function (_self) {
    return _selectedIndexMutateInPlace_2(_self, -1n);
  },
], [
  ["indexOf"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5pc0VtcHR5LmlmIHsKCQkJLTEKCQl9IHsKCQkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCQkwLnRvRG8oc2VsZi5sZW5ndGggLSAxKSB7IDppbmRleCB8CgkJCQkJKHNlbGYub3B0aW9ucy5pdGVtKGluZGV4KS52YWx1ZSA9IGFTdHJpbmcpLmlmVHJ1ZSB7CgkJCQkJCWluZGV4LnJldHVybgoJCQkJCX0KCQkJCX07CgkJCQktMQoJCQl9CgkJfQoJfQ==",
  function (_self, _aString) {
    return _if_3(_isEmpty_1(_aString), function () {
      return -1n;
    }, function () {
      return _withReturn_1(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Function definition: _return_1",
        );

        _toDo_3(0n, _hyphenMinus_2(_length_1(_self), 1n), function (_index) {
          return _ifTrue_2(
            _equalsSign_2(
              _value_1(_item_2(_options_1(_self), _index)),
              _aString,
            ),
            function () {
              return _return_1(_index);
            },
          );
        });
        return -1n;
      });
    });
  },
], [
  ["item"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5pdGVtKF9hbkludGVnZXIpOwoJCT4KCX0=",
  function (_self, _anInteger) {
    return _self.item(_anInteger);
  },
], [
  ["labels"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGFiZWxzOwoJCT4KCX0=",
  function (_self) {
    return _self.labels;
  },
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGVuZ3RoOwoJCT4KCX0=",
  function (_self) {
    return _self.length;
  },
], [
  ["lengthMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5sZW5ndGggPSBfYW5JbnRlZ2VyOwoJCT4KCX0=",
  function (_self, _anInteger) {
    return _self.length = _anInteger;
  },
], [
  ["options"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYub3B0aW9uczsKCQk+Cgl9",
  function (_self) {
    return _self.options;
  },
], [
  ["remove"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5yZW1vdmUoX2FuSW50ZWdlcik7CgkJPgoJfQ==",
  function (_self, _anInteger) {
    return _self.remove(_anInteger);
  },
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sZW5ndGggOj0gMAoJfQ==",
  function (_self) {
    return _lengthMutateInPlace_2(_self, 0n);
  },
], [
  ["select"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5zZWxlY3RlZEluZGV4IDo9IHNlbGYuaW5kZXhPZihhU3RyaW5nKQoJfQ==",
  function (_self, _aString) {
    return _selectedIndexMutateInPlace_2(_self, _indexOf_2(_self, _aString));
  },
], [
  ["selectedIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2VsZWN0ZWRJbmRleDsKCQk+Cgl9",
  function (_self) {
    return _self.selectedIndex;
  },
], [
  ["selectedIndexMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5zZWxlY3RlZEluZGV4ID0gX2FuSW50ZWdlcjsKCQk+Cgl9",
  function (_self, _anInteger) {
    return _self.selectedIndex = _anInteger;
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2l6ZTsKCQk+Cgl9",
  function (_self) {
    return _self.size;
  },
], [
  ["sizeMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5zaXplID0gX2FuSW50ZWdlcjsKCQk+Cgl9",
  function (_self, _anInteger) {
    return _self.size = _anInteger;
  },
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHlwZTsKCQk+Cgl9",
  function (_self) {
    return _self.type;
  },
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2VsZWN0ZWRJbmRleCA9IC0xKS5pZiB7CgkJCScnCgkJfSB7CgkJCXNlbGYuaXRlbShzZWxmLnNlbGVjdGVkSW5kZXgpLnZhbHVlCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_equalsSign_2(_selectedIndex_1(_self), -1n), function () {
      return "";
    }, function () {
      return _value_1(_item_2(_self, _selectedIndex_1(_self)));
    });
  },
]]);
_declareType_6(
  "HTMLSpanElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLSpanElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLTableElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLTableElement"], "DocumentObjectModel", [[
  ["caption"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2FwdGlvbjsKCQk+Cgl9",
  function (_self) {
    return _self.caption;
  },
], [
  ["rows"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucm93czsKCQk+Cgl9",
  function (_self) {
    return _self.rows;
  },
], [
  ["toHtmlTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
]]);
_declareMethodList_3(["List"], "DocumentObjectModel", []);
_declareMethodList_3(["Association"], "DocumentObjectModel", [[
  ["toHtmlRow"],
  ["self", "toString/1"],
  "eyA6c2VsZiA6dG9TdHJpbmcvMSB8CgkJc2VsZi5rZXlBbmRWYWx1ZS50b0h0bWxSb3codG9TdHJpbmcvMSkKCX0=",
  function (_self, _toString_1) {
    sl.splArityCheck(
      _toString_1,
      1,
      "Function definition: _self, _toString_1",
    );

    return _toHtmlRow_2(_keyAndValue_1(_self), _toString_1);
  },
]]);
_declareMethodList_3(["Record"], "DocumentObjectModel", [[
  ["toHtmlTable"],
  ["self", "toString/1"],
  "eyA6c2VsZiA6dG9TdHJpbmcvMSB8CgkJc2VsZi5hc3NvY2lhdGlvbnMudG9IdG1sVGFibGUodG9TdHJpbmcvMSkKCX0=",
  function (_self, _toString_1) {
    sl.splArityCheck(
      _toString_1,
      1,
      "Function definition: _self, _toString_1",
    );

    return _toHtmlTable_2(_associations_1(_self), _toString_1);
  },
]]);
_declareType_6(
  "HTMLTableCellElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLTableCellElement"], "DocumentObjectModel", [[
  ["cellIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2VsbEluZGV4OwoJCT4KCX0=",
  function (_self) {
    return _self.cellIndex;
  },
]]);
_declareType_6(
  "HTMLTableColElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLTableColElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLTableRowElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLTableRowElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLTableSectionElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLTableSectionElement"], "DocumentObjectModel", []);
_declareType_6(
  "HTMLTemplateElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLTemplateElement"], "DocumentObjectModel", [[
  ["content"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29udGVudDsKCQk+Cgl9",
  function (_self) {
    return _self.content;
  },
]]);
_declareType_6(
  "HTMLTextAreaElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLTextAreaElement"], "DocumentObjectModel", [[
  ["cols"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29sczsKCQk+Cgl9",
  function (_self) {
    return _self.cols;
  },
], [
  ["colsMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5jb2xzID0gX2FuSW50ZWdlcjsKCQk+Cgl9",
  function (_self, _anInteger) {
    return _self.cols = _anInteger;
  },
], [
  ["readOnly"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVhZE9ubHk7CgkJPgoJfQ==",
  function (_self) {
    return _self.readOnly;
  },
], [
  ["readOnlyMutateInPlace"],
  ["self", "aBoolean"],
  "eyA6c2VsZiA6YUJvb2xlYW4gfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnJlYWRPbmx5ID0gX2FCb29sZWFuOwoJCT4KCX0=",
  function (_self, _aBoolean) {
    return _self.readOnly = _aBoolean;
  },
], [
  ["rows"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucm93czsKCQk+Cgl9",
  function (_self) {
    return _self.rows;
  },
], [
  ["rowsMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5yb3dzID0gX2FuSW50ZWdlcjsKCQk+Cgl9",
  function (_self, _anInteger) {
    return _self.rows = _anInteger;
  },
], [
  ["selectionEnd"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2VsZWN0aW9uRW5kOwoJCT4KCX0=",
  function (_self) {
    return _self.selectionEnd;
  },
], [
  ["selectionStart"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2VsZWN0aW9uU3RhcnQ7CgkJPgoJfQ==",
  function (_self) {
    return _self.selectionStart;
  },
], [
  ["setRangeText"],
  ["self", "replacement", "startSelection", "endSelection", "selectMode"],
  "eyA6c2VsZiA6cmVwbGFjZW1lbnQgOnN0YXJ0U2VsZWN0aW9uIDplbmRTZWxlY3Rpb24gOnNlbGVjdE1vZGUgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnNldFJhbmdlVGV4dChfcmVwbGFjZW1lbnQsIF9zdGFydFNlbGVjdGlvbiwgX2VuZFNlbGVjdGlvbiwgX3NlbGVjdE1vZGUpOwoJCT4KCX0=",
  function (_self, _replacement, _startSelection, _endSelection, _selectMode) {
    return _self.setRangeText(
      _replacement,
      _startSelection,
      _endSelection,
      _selectMode,
    );
  },
], [
  ["setSelectionRange"],
  ["self", "i", "j"],
  "eyA6c2VsZiA6aSA6aiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2V0U2VsZWN0aW9uUmFuZ2UoX2ksIF9qKTsKCQk+Cgl9",
  function (_self, _i, _j) {
    return _self.setSelectionRange(_i, _j);
  },
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHlwZTsKCQk+Cgl9",
  function (_self) {
    return _self.type;
  },
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudmFsdWU7CgkJPgoJfQ==",
  function (_self) {
    return _self.value;
  },
], [
  ["valueMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudmFsdWUgPSBfYVN0cmluZzsKCQk+Cgl9",
  function (_self, _aString) {
    return _self.value = _aString;
  },
]]);
_declareType_6(
  "HTMLUListElement",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Element", "@HtmlElement"],
  [],
  null,
);
_declareMethodList_3(["HTMLUListElement"], "DocumentObjectModel", []);
_declareType_6(
  "ImageBitmap",
  true,
  "DocumentObjectModel",
  ["@Object"],
  [],
  null,
);
_declareMethodList_3(["ImageBitmap"], "DocumentObjectModel", [[
  ["close"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2xvc2UoKTsKCQk+Cgl9",
  function (_self) {
    return _self.close();
  },
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGVpZ2h0OwoJCT4KCX0=",
  function (_self) {
    return _self.height;
  },
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYud2lkdGg7CgkJPgoJfQ==",
  function (_self) {
    return _self.width;
  },
]]);
_declareMethodList_3(
  ["BinaryLargeObject", "HTMLImageElement"],
  "DocumentObjectModel",
  [[
    ["ImageBitmap"],
    ["self"],
    "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gY3JlYXRlSW1hZ2VCaXRtYXAoX3NlbGYpOwoJCT4KCX0=",
    function (_self) {
      return createImageBitmap(_self);
    },
  ]],
);
_declareType_6("ImageData", true, "DocumentObjectModel", ["@Object"], [], null);
_declareMethodList_3(["ImageData"], "DocumentObjectModel", [[
  ["colourSpace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29sb3JTcGFjZTsKCQk+Cgl9",
  function (_self) {
    return _self.colorSpace;
  },
], [
  ["data"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZGF0YTsKCQk+Cgl9",
  function (_self) {
    return _self.data;
  },
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGVpZ2h0OwoJCT4KCX0=",
  function (_self) {
    return _self.height;
  },
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYud2lkdGg7CgkJPgoJfQ==",
  function (_self) {
    return _self.width;
  },
]]);
_declareType_6(
  "KeyboardEvent",
  true,
  "DocumentObjectModel",
  ["@Object", "@UiEvent", "@Event"],
  [],
  null,
);
_declareMethodList_3(["KeyboardEvent"], "DocumentObjectModel", [[
  ["ctrlKey"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY3RybEtleTsKCQk+Cgl9",
  function (_self) {
    return _self.ctrlKey;
  },
], [
  ["key"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYua2V5OwoJCT4KCX0=",
  function (_self) {
    return _self.key;
  },
], [
  ["shiftKey"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2hpZnRLZXk7CgkJPgoJfQ==",
  function (_self) {
    return _self.shiftKey;
  },
]]);
_declareType_6(
  "MediaSource",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget"],
  [],
  null,
);
_declareMethodList_3(["MediaSource"], "DocumentObjectModel", []);
_declareType_6(
  "MouseEvent",
  true,
  "DocumentObjectModel",
  ["@Object", "@UiEvent", "@Event", "@MouseEvent"],
  [],
  null,
);
_declareMethodList_3(["MouseEvent"], "DocumentObjectModel", []);
_declareType_6(
  "NamedNodeMap",
  true,
  "DocumentObjectModel",
  ["@Object"],
  [],
  null,
);
_declareMethodList_3(["NamedNodeMap"], "DocumentObjectModel", [[
  ["getNamedItem"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0TmFtZWRJdGVtKGFTdHJpbmcpOwoJCT4KCX0=",
  function (_self, _aString) {
    return _self.getNamedItem(aString);
  },
], [
  ["item"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5pdGVtKF9hbkludGVnZXIpOwoJCT4KCX0=",
  function (_self, _anInteger) {
    return _self.item(_anInteger);
  },
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGVuZ3RoOwoJCT4KCX0=",
  function (_self) {
    return _self.length;
  },
]]);
_declareType_6("NodeList", true, "DocumentObjectModel", ["@Object"], [], null);
_declareMethodList_3(["NodeList"], "DocumentObjectModel", [[
  ["at"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkvKiBPbmUtaW5kZXhlZCAqLwoJCXNlbGYuaXRlbShhbkludGVnZXIgLSAxKQoJfQ==",
  function (_self, _anInteger) {
    return _item_2(_self, _hyphenMinus_2(_anInteger, 1n));
  },
], [
  ["item"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5pdGVtKF9hbkludGVnZXIpOwoJCT4KCX0=",
  function (_self, _anInteger) {
    return _self.item(_anInteger);
  },
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubGVuZ3RoOwoJCT4KCX0=",
  function (_self) {
    return _self.length;
  },
]]);
_declareType_6(
  "OffscreenCanvas",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget"],
  [],
  null,
);
_declareMethodList_3(["OffscreenCanvas"], "DocumentObjectModel", [[
  ["getContext"],
  ["self", "contextType", "contextAttributes"],
  "eyA6c2VsZiA6Y29udGV4dFR5cGUgOmNvbnRleHRBdHRyaWJ1dGVzIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5nZXRDb250ZXh0KF9jb250ZXh0VHlwZSwgX2NvbnRleHRBdHRyaWJ1dGVzKTsKCQk+Cgl9",
  function (_self, _contextType, _contextAttributes) {
    return _self.getContext(_contextType, _contextAttributes);
  },
]]);
_declareType_6(
  "OffscreenCanvasRenderingContext2D",
  true,
  "DocumentObjectModel",
  ["@Object"],
  [],
  null,
);
_declareMethodList_3(
  ["OffscreenCanvasRenderingContext2D"],
  "DocumentObjectModel",
  [],
);
_declareMethodList_3(["Float"], "DocumentObjectModel", [[
  ["OffscreenCanvas"],
  ["self", "height"],
  "eyA6c2VsZiA6aGVpZ2h0IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBuZXcgT2Zmc2NyZWVuQ2FudmFzKF9zZWxmLCBfaGVpZ2h0KTsKCQk+Cgl9",
  function (_self, _height) {
    return new OffscreenCanvas(_self, _height);
  },
]]);
_declareType_6("Path2D", true, "DocumentObjectModel", ["@Object"], [], null);
_declareMethodList_3(["Path2D"], "DocumentObjectModel", []);
_declareType_6(
  "PointerEvent",
  true,
  "DocumentObjectModel",
  ["@Object", "@UiEvent", "@Event", "@MouseEvent"],
  [],
  null,
);
_declareMethodList_3(["PointerEvent"], "DocumentObjectModel", [[
  ["altitudeAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYWx0aXR1ZGVBbmdsZTsKCQk+Cgl9",
  function (_self) {
    return _self.altitudeAngle;
  },
], [
  ["azimuthAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYXppbXV0aEFuZ2xlOwoJCT4KCX0=",
  function (_self) {
    return _self.azimuthAngle;
  },
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGVpZ2h0OwoJCT4KCX0=",
  function (_self) {
    return _self.height;
  },
], [
  ["isPrimary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaXNQcmltYXJ5OwoJCT4KCX0=",
  function (_self) {
    return _self.isPrimary;
  },
], [
  ["pointerId"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucG9pbnRlcklkOwoJCT4KCX0=",
  function (_self) {
    return _self.pointerId;
  },
], [
  ["pointerType"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucG9pbnRlclR5cGU7CgkJPgoJfQ==",
  function (_self) {
    return _self.pointerType;
  },
], [
  ["pressure"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucHJlc3N1cmU7CgkJPgoJfQ==",
  function (_self) {
    return _self.pressure;
  },
], [
  ["tangentialPressure"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGFuZ2VudGlhbFByZXNzdXJlOwoJCT4KCX0=",
  function (_self) {
    return _self.tangentialPressure;
  },
], [
  ["tiltX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGlsdFg7CgkJPgoJfQ==",
  function (_self) {
    return _self.tiltX;
  },
], [
  ["tiltY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGlsdFk7CgkJPgoJfQ==",
  function (_self) {
    return _self.tiltY;
  },
], [
  ["twist"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHdpc3Q7CgkJPgoJfQ==",
  function (_self) {
    return _self.twist;
  },
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYud2lkdGg7CgkJPgoJfQ==",
  function (_self) {
    return _self.width;
  },
]]);
_declareType_6("Selection", true, "DocumentObjectModel", ["@Object"], [], null);
_declareMethodList_3(["Selection"], "DocumentObjectModel", [[
  ["anchorNode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuYW5jaG9yTm9kZTsKCQk+Cgl9",
  function (_self) {
    return _self.anchorNode;
  },
], [
  ["anchorOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogT25lLWluZGV4ZWQgKi8KCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5hbmNob3JPZmZzZXQgKyAxOwoJCT4KCX0=",
  function (_self) {
    return _self.anchorOffset + 1;
  },
], [
  ["collapse"],
  ["self", "node", "offset"],
  "eyA6c2VsZiA6bm9kZSA6b2Zmc2V0IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5jb2xsYXBzZShfbm9kZSwgX29mZnNldCk7CgkJPgoJfQ==",
  function (_self, _node, _offset) {
    return _self.collapse(_node, _offset);
  },
], [
  ["collapseToEnd"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29sbGFwc2VUb0VuZCgpOwoJCT4KCX0=",
  function (_self) {
    return _self.collapseToEnd();
  },
], [
  ["collapseToStart"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29sbGFwc2VUb1N0YXJ0KCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.collapseToStart();
  },
], [
  ["containsNode"],
  ["self", "node", "partialContainment"],
  "eyA6c2VsZiA6bm9kZSA6cGFydGlhbENvbnRhaW5tZW50IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5jb250YWluc05vZGUoX25vZGUsIF9wYXJ0aWFsQ29udGFpbm1lbnQpOwoJCT4KCX0=",
  function (_self, _node, _partialContainment) {
    return _self.containsNode(_node, _partialContainment);
  },
], [
  ["direction"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZGlyZWN0aW9uOwoJCT4KCX0=",
  function (_self) {
    return _self.direction;
  },
], [
  ["focusNode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZm9jdXNOb2RlOwoJCT4KCX0=",
  function (_self) {
    return _self.focusNode;
  },
], [
  ["focusOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZm9jdXNPZmZzZXQgKyAxOwoJCT4KCX0=",
  function (_self) {
    return _self.focusOffset + 1;
  },
], [
  ["getRangeAt"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkvKiBPbmUtaW5kZXhlZCAqLwoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmdldFJhbmdlQXQoX2FuSW50ZWdlciAtIDEpOwoJCT4KCX0=",
  function (_self, _anInteger) {
    return _self.getRangeAt(_anInteger - 1);
  },
], [
  ["isCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlID0gJ0NhcmV0JwoJfQ==",
  function (_self) {
    return _equalsSign_2(_type_1(_self), "Caret");
  },
], [
  ["isRange"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlID0gJ1JhbmdlJwoJfQ==",
  function (_self) {
    return _equalsSign_2(_type_1(_self), "Range");
  },
], [
  ["range"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucmFuZ2VDb3VudCA9IDEpLmlmIHsKCQkJc2VsZi5nZXRSYW5nZUF0KDEpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1NlbGVjdGlvbj4+cmFuZ2U6IG1vcmUgdGhhbiBvbmUgcmFuZ2UnKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_equalsSign_2(_rangeCount_1(_self), 1n), function () {
      return _getRangeAt_2(_self, 1n);
    }, function () {
      return _error_2(_self, "Selection>>range: more than one range");
    });
  },
], [
  ["rangeCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmFuZ2VDb3VudDsKCQk+Cgl9",
  function (_self) {
    return _self.rangeCount;
  },
], [
  ["removeAllRanges"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVtb3ZlQWxsUmFuZ2VzKCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.removeAllRanges();
  },
], [
  ["toString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudG9TdHJpbmcoKTsKCQk+Cgl9",
  function (_self) {
    return _self.toString();
  },
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHlwZTsKCQk+Cgl9",
  function (_self) {
    return _self.type;
  },
]]);
_declareType_6(
  "Text",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@CharacterData"],
  [],
  null,
);
_declareMethodList_3(["Text"], "DocumentObjectModel", [[
  ["wholeText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYud2hvbGVUZXh0OwoJCT4KCX0=",
  function (_self) {
    return _self.wholeText;
  },
]]);
_declareMethodList_3(["Window"], "DocumentObjectModel", [[
  ["document"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZG9jdW1lbnQ7CgkJPgoJfQ==",
  function (_self) {
    return _self.document;
  },
], [
  ["getComputedStyle"],
  ["self", "element"],
  "eyA6c2VsZiA6ZWxlbWVudCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0Q29tcHV0ZWRTdHlsZShfZWxlbWVudCk7CgkJPgoJfQ==",
  function (_self, _element) {
    return _self.getComputedStyle(_element);
  },
], [
  ["getSelection"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0U2VsZWN0aW9uKCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.getSelection();
  },
], [
  ["innerHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW5uZXJIZWlnaHQ7CgkJPgoJfQ==",
  function (_self) {
    return _self.innerHeight;
  },
], [
  ["innerWidth"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW5uZXJXaWR0aDsKCQk+Cgl9",
  function (_self) {
    return _self.innerWidth;
  },
]]);
_declareMethodList_3(["HTMLDocument", "Window"], "DocumentObjectModel", [[
  ["caretBoundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbGVtZW50QXRDYXJldC5nZXRCb3VuZGluZ0NsaWVudFJlY3QKCX0=",
  function (_self) {
    return _getBoundingClientRect_1(_elementAtCaret_1(_self));
  },
], [
  ["caretIsInTextAreaElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZWxlY3Rpb24ucmFuZ2UuaXNJblRleHRBcmVhRWxlbWVudAoJfQ==",
  function (_self) {
    return _isInTextAreaElement_1(_range_1(_selection_1(_self)));
  },
], [
  ["caretIsInTextNode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZWxlY3Rpb24ucmFuZ2Uuc3RhcnRDb250YWluZXIuaXNUZXh0Cgl9",
  function (_self) {
    return _isText_1(_startContainer_1(_range_1(_selection_1(_self))));
  },
], [
  ["elementAtCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLnNlbGVjdGlvbi5yYW5nZS5zdGFydENvbnRhaW5lcjsKCQljLmlzVGV4dC5pZiB7CgkJCWMucGFyZW50RWxlbWVudAoJCX0gewoJCQljLmlzRWxlbWVudC5pZiB7CgkJCQljCgkJCX0gewoJCQkJc2VsZi5lcnJvcignZWxlbWVudEF0Q2FyZXQ6IG5vdCB0ZXh0IG9yIGVsZW1lbnQ/JykKCQkJfQoJCX0KCX0=",
  function (_self) {
    let _c = _startContainer_1(_range_1(_selection_1(_self)));
    return _if_3(_isText_1(_c), function () {
      return _parentElement_1(_c);
    }, function () {
      return _if_3(_isElement_1(_c), function () {
        return _c;
      }, function () {
        return _error_2(_self, "elementAtCaret: not text or element?");
      });
    });
  },
], [
  ["insertStringAtCaret"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5zZWxlY3Rpb24ucmFuZ2UuaW5zZXJ0Tm9kZSgKCQkJc2VsZi5kb2N1bWVudC5jcmVhdGVUZXh0Tm9kZSgKCQkJCWFTdHJpbmcKCQkJKQoJCSkKCX0=",
  function (_self, _aString) {
    return _insertNode_2(
      _range_1(_selection_1(_self)),
      _createTextNode_2(_document_1(_self), _aString),
    );
  },
], [
  ["paragraphAtCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJhbmdlID0gc2VsZi5zZWxlY3Rpb24ucmFuZ2U7CgkJcmFuZ2UuaXNJblRleHRBcmVhRWxlbWVudC5pZiB7CgkJCWxldCB0ZXh0QXJlYSA9IHJhbmdlLnN0YXJ0Q29udGFpbmVyLmNoaWxkTm9kZXNbcmFuZ2Uuc3RhcnRPZmZzZXRdOwoJCQl0ZXh0QXJlYS52YWx1ZS5wYXJhZ3JhcGhBdEluZGV4KHRleHRBcmVhLnNlbGVjdGlvblN0YXJ0KQoJCX0gewoJCQlyYW5nZS5zdGFydENvbnRhaW5lci5pc1RleHQuaWYgewoJCQkJbGV0IHRleHQgPSByYW5nZS5zdGFydENvbnRhaW5lci5ub2RlVmFsdWU7CgkJCQlsZXQgaW5kZXggPSByYW5nZS5zdGFydE9mZnNldDsKCQkJCSh0ZXh0LnNpemUgKyAxID0gaW5kZXgpLmlmVHJ1ZSB7CgkJCQkJaW5kZXggOj0gaW5kZXggLSAxCgkJCQl9OwoJCQkJdGV4dC5pbmNsdWRlc0luZGV4KGluZGV4KS5pZiB7CgkJCQkJdGV4dC5wYXJhZ3JhcGhBdEluZGV4KGluZGV4KQoJCQkJfSB7CgkJCQkJc2VsZi5lcnJvcigncGFyYWdyYXBoQXRDYXJldDogaW52YWxpZCBpbmRleCcpCgkJCQl9CgkJCX0gewoJCQkJc2VsZi51bmltcGxlbWVudGVkQ2FzZSgncGFyYWdyYXBoQXRDYXJldCcpCgkJCX0KCQl9Cgl9",
  function (_self) {
    let _range = _range_1(_selection_1(_self));
    return _if_3(_isInTextAreaElement_1(_range), function () {
      let _textArea = _at_2(
        _childNodes_1(_startContainer_1(_range)),
        _startOffset_1(_range),
      );
      return _paragraphAtIndex_2(
        _value_1(_textArea),
        _selectionStart_1(_textArea),
      );
    }, function () {
      return _if_3(_isText_1(_startContainer_1(_range)), function () {
        let _text = _nodeValue_1(_startContainer_1(_range));
        let _index = _startOffset_1(_range);
        _ifTrue_2(
          _equalsSign_2(_plusSign_2(_size_1(_text), 1n), _index),
          function () {
            return _index = _hyphenMinus_2(_index, 1n);
          },
        );
        return _if_3(_includesIndex_2(_text, _index), function () {
          return _paragraphAtIndex_2(_text, _index);
        }, function () {
          return _error_2(_self, "paragraphAtCaret: invalid index");
        });
      }, function () {
        return _unimplementedCase_2(_self, "paragraphAtCaret");
      });
    });
  },
], [
  ["selectedText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0U2VsZWN0aW9uKCkudG9TdHJpbmcoKTsKCQk+Cgl9",
  function (_self) {
    return _self.getSelection().toString();
  },
], [
  ["selectedTextOrParagraphAtCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRleHQgPSBzZWxmLnNlbGVjdGVkVGV4dDsKCQl0ZXh0LmlzRW1wdHkuaWYgewoJCQlzZWxmLnBhcmFncmFwaEF0Q2FyZXQKCQl9IHsKCQkJdGV4dAoJCX0KCX0=",
  function (_self) {
    let _text = _selectedText_1(_self);
    return _if_3(_isEmpty_1(_text), function () {
      return _paragraphAtCaret_1(_self);
    }, function () {
      return _text;
    });
  },
], [
  ["selectedTextOrWordAtCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRleHQgPSBzZWxmLnNlbGVjdGVkVGV4dDsKCQl0ZXh0LmlzRW1wdHkuaWYgewoJCQlzZWxmLndvcmRBdENhcmV0CgkJfSB7CgkJCXRleHQKCQl9Cgl9",
  function (_self) {
    let _text = _selectedText_1(_self);
    return _if_3(_isEmpty_1(_text), function () {
      return _wordAtCaret_1(_self);
    }, function () {
      return _text;
    });
  },
], [
  ["selection"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0U2VsZWN0aW9uKCk7CgkJPgoJfQ==",
  function (_self) {
    return _self.getSelection();
  },
], [
  ["wordAtCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNlbGVjdGlvbiA9IHNlbGYuc2VsZWN0aW9uOwoJCWxldCB0ZXh0ID0gc2VsZWN0aW9uLmZvY3VzTm9kZS50ZXh0Q29udGVudDsKCQlsZXQgaW5kZXggPSBzZWxlY3Rpb24uZm9jdXNPZmZzZXQ7CgkJdGV4dC53b3JkQXRJbmRleChpbmRleCkKCX0=",
  function (_self) {
    let _selection = _selection_1(_self);
    let _text = _textContent_1(_focusNode_1(_selection));
    let _index = _focusOffset_1(_selection);
    return _wordAtIndex_2(_text, _index);
  },
]]);
_declareType_6(
  "WebGLRenderingContext",
  true,
  "DocumentObjectModel",
  ["@Object"],
  [],
  null,
);
_declareMethodList_3(["WebGLRenderingContext"], "DocumentObjectModel", []);
_declareType_6(
  "XMLDocument",
  true,
  "DocumentObjectModel",
  ["@Object", "@EventTarget", "@Node", "@Document"],
  [],
  null,
);
_declareMethodList_3(["XMLDocument"], "DocumentObjectModel", []);
