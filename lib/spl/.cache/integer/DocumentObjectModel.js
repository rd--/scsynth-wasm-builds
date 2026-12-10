/*  Requires: BinaryLargeObject Event EventTarget  */

_declareTrait_2("@AbstractRange", "DocumentObjectModel");
_declareMethodList_3(["@AbstractRange"], "DocumentObjectModel", []);
_declareTrait_2("@AnimationTimeline", "DocumentObjectModel");
_declareMethodList_3(["@AnimationTimeline"], "DocumentObjectModel", [[
  ["currentTime"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmN1cnJlbnRUaW1lOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.currentTime;
  }, ["self"]),
]]);
_declareTrait_2("@CharacterData", "DocumentObjectModel");
_declareMethodList_3(["@CharacterData"], "DocumentObjectModel", [[
  ["data"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmRhdGE7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.data;
  }, ["self"]),
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxlbmd0aDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.length;
  }, ["self"]),
]]);
_declareTrait_2("@CssProperties", "DocumentObjectModel");
_declareMethodList_3(["@CssProperties"], "DocumentObjectModel", [[
  ["at"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5nZXRQcm9wZXJ0eVZhbHVlKG5hbWUpCgl9",
  sl.annotateFunction(function (_self, _name) {
    /* Statements */
    return _getPropertyValue_2(_self, _name);
  }, ["self", "name"]),
], [
  ["cssText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNzc1RleHQ7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.cssText;
  }, ["self"]),
], [
  ["cssTextMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNzc1RleHQgPSBfYVN0cmluZzs+Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.cssText = _aString;
  }, ["self", "aString"]),
], [
  ["getPropertyPriority"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmdldFByb3BlcnR5UHJpb3JpdHkoKTs+Cgl9",
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.getPropertyPriority();
  }, ["self", "name"]),
], [
  ["getPropertyValue"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmdldFByb3BlcnR5VmFsdWUoX25hbWUpOz4KCX0=",
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.getPropertyValue(_name);
  }, ["self", "name"]),
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxlbmd0aDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.length;
  }, ["self"]),
], [
  ["putInPlace"],
  ["self", "name", "value"],
  "eyA6c2VsZiA6bmFtZSA6dmFsdWUgfAoJCXNlbGYuc2V0UHJvcGVydHkobmFtZSwgdmFsdWUsICcnKQoJfQ==",
  sl.annotateFunction(function (_self, _name, _value) {
    /* Statements */
    return _setProperty_4(_self, _name, _value, "");
  }, ["self", "name", "value"]),
], [
  ["removeProperty"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJlbW92ZVByb3BlcnR5KF9uYW1lKTs+Cgl9",
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.removeProperty(_name);
  }, ["self", "name"]),
], [
  ["setProperties"],
  ["self", "aDictionary"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgfAoJCWFEaWN0aW9uYXJ5LndpdGhJbmRleERvIHsgOnZhbHVlIDprZXkgfAoJCQlzZWxmLnNldFByb3BlcnR5KGtleSwgdmFsdWUsICcnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aDictionary) {
    /* Statements */
    return _withIndexDo_2(
      _aDictionary,
      sl.annotateFunction(function (_value, _key) {
        /* Statements */
        return _setProperty_4(_self, _key, _value, "");
      }, ["value", "key"]),
    );
  }, ["self", "aDictionary"]),
], [
  ["setProperty"],
  ["self", "name", "value", "priority"],
  "eyA6c2VsZiA6bmFtZSA6dmFsdWUgOnByaW9yaXR5IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuc2V0UHJvcGVydHkoX25hbWUsIF92YWx1ZSwgX3ByaW9yaXR5KTs+Cgl9",
  sl.annotateFunction(function (_self, _name, _value, _priority) {
    /* Primitive */
    return _self.setProperty(_name, _value, _priority);
  }, ["self", "name", "value", "priority"]),
]]);
_declareTrait_2("@CssRule", "DocumentObjectModel");
_declareMethodList_3(["@CssRule"], "DocumentObjectModel", [[
  ["cssText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNzc1RleHQ7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.cssText;
  }, ["self"]),
]]);
_declareTrait_2("@Document", "DocumentObjectModel");
_declareMethodList_3(["@Document"], "DocumentObjectModel", [[
  ["adoptedStyleSheetsMutateInPlace"],
  ["self", "styleSheets"],
  "eyA6c2VsZiA6c3R5bGVTaGVldHMgfAoJCTxwcmltaXRpdmU6IF9zZWxmLmFkb3B0ZWRTdHlsZVNoZWV0cyA9IF9zdHlsZVNoZWV0czs+CgkJbmlsCgl9",
  sl.annotateFunction(function (_self, _styleSheets) {
    /* Primitive */
    _self.adoptedStyleSheets = _styleSheets;
    /* Statements */
    return null;
  }, ["self", "styleSheets"]),
], [
  ["body"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmJvZHk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.body;
  }, ["self"]),
], [
  ["createElement"],
  ["self", "tagName"],
  "eyA6c2VsZiA6dGFnTmFtZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNyZWF0ZUVsZW1lbnQoX3RhZ05hbWUpOz4KCX0=",
  sl.annotateFunction(function (_self, _tagName) {
    /* Primitive */
    return _self.createElement(_tagName);
  }, ["self", "tagName"]),
], [
  ["createElement"],
  ["self", "tagName", "attributeDictionary"],
  "eyA6c2VsZiA6dGFnTmFtZSA6YXR0cmlidXRlRGljdGlvbmFyeSB8CgkJbGV0IGVsZW1lbnQgPSBzZWxmLmNyZWF0ZUVsZW1lbnQodGFnTmFtZSk7CgkJZWxlbWVudC5zZXRBdHRyaWJ1dGVzKGF0dHJpYnV0ZURpY3Rpb25hcnkpOwoJCWVsZW1lbnQKCX0=",
  sl.annotateFunction(function (_self, _tagName, _attributeDictionary) {
    /* Statements */
    let _element = _createElement_2(_self, _tagName);
    _setAttributes_2(_element, _attributeDictionary);
    return _element;
  }, ["self", "tagName", "attributeDictionary"]),
], [
  ["createElementNS"],
  ["self", "namespaceURI", "qualifiedName"],
  "eyA6c2VsZiA6bmFtZXNwYWNlVVJJIDpxdWFsaWZpZWROYW1lIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuY3JlYXRlRWxlbWVudE5TKF9uYW1lc3BhY2VVUkksIF9xdWFsaWZpZWROYW1lKTs+Cgl9",
  sl.annotateFunction(function (_self, _namespaceURI, _qualifiedName) {
    /* Primitive */
    return _self.createElementNS(_namespaceURI, _qualifiedName);
  }, ["self", "namespaceURI", "qualifiedName"]),
], [
  ["createRange"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNyZWF0ZVJhbmdlKCk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.createRange();
  }, ["self"]),
], [
  ["createTextNode"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNyZWF0ZVRleHROb2RlKF9hU3RyaW5nKTs+Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.createTextNode(_aString);
  }, ["self", "aString"]),
], [
  ["defaultView"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmRlZmF1bHRWaWV3Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.defaultView;
  }, ["self"]),
], [
  ["documentElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmRvY3VtZW50RWxlbWVudDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.documentElement;
  }, ["self"]),
], [
  ["getElementById"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmdldEVsZW1lbnRCeUlkKF9hU3RyaW5nKTs+Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.getElementById(_aString);
  }, ["self", "aString"]),
], [
  ["getSelection"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmdldFNlbGVjdGlvbigpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.getSelection();
  }, ["self"]),
], [
  ["importNode"],
  ["self", "externalNode", "deep"],
  "eyA6c2VsZiA6ZXh0ZXJuYWxOb2RlIDpkZWVwIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuaW1wb3J0Tm9kZShfZXh0ZXJuYWxOb2RlLCBfZGVlcCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _externalNode, _deep) {
    /* Primitive */
    return _self.importNode(_externalNode, _deep);
  }, ["self", "externalNode", "deep"]),
], [
  ["parseHtml"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJbGV0IHRlbXBsYXRlID0gc2VsZi5jcmVhdGVFbGVtZW50KCd0ZW1wbGF0ZScpOwoJCXRlbXBsYXRlLmlubmVySHRtbCA6PSBhU3RyaW5nOwoJCSh0ZW1wbGF0ZS5jb250ZW50LmNoaWxkTm9kZXMubGVuZ3RoID0gMSkuaWYgewoJCQl0ZW1wbGF0ZS5jb250ZW50LmZpcnN0Q2hpbGQKCQl9IHsKCQkJc2VsZi5lcnJvcigncGFyc2VIdG1sOiBub3Qgc2luZ3VsYXIgbm9kZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    let _template = _createElement_2(_self, "template");
    _innerHtmlMutateInPlace_2(_template, _aString);
    return _if_3(
      _equalsSign_2(_length_1(_childNodes_1(_content_1(_template))), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _firstChild_1(_content_1(_template));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "parseHtml: not singular node");
      }, []),
    );
  }, ["self", "aString"]),
], [
  ["querySelector"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnF1ZXJ5U2VsZWN0b3IoX2FTdHJpbmcpOz4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.querySelector(_aString);
  }, ["self", "aString"]),
], [
  ["querySelectorAll"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnF1ZXJ5U2VsZWN0b3JBbGwoX2FTdHJpbmcpOz4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.querySelectorAll(_aString);
  }, ["self", "aString"]),
], [
  ["styleSheetList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIFsuLi5fc2VsZi5zdHlsZVNoZWV0c107PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return [..._self.styleSheets];
  }, ["self"]),
], [
  ["styleSheets"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnN0eWxlU2hlZXRzOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.styleSheets;
  }, ["self"]),
], [
  ["timeline"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRpbWVsaW5lOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.timeline;
  }, ["self"]),
], [
  ["visibilityState"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnZpc2liaWxpdHlTdGF0ZTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.visibilityState;
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "DocumentObjectModel", [[
  ["createElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLndpbmRvdy5kb2N1bWVudC5jcmVhdGVFbGVtZW50KHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _createElement_2(_document_1(_window_1(_system)), _self);
  }, ["self"]),
], [
  ["createElement"],
  ["self", "attributeDictionary"],
  "eyA6c2VsZiA6YXR0cmlidXRlRGljdGlvbmFyeSB8CgkJc3lzdGVtLndpbmRvdy5kb2N1bWVudC5jcmVhdGVFbGVtZW50KHNlbGYsIGF0dHJpYnV0ZURpY3Rpb25hcnkpCgl9",
  sl.annotateFunction(function (_self, _attributeDictionary) {
    /* Statements */
    return _createElement_3(
      _document_1(_window_1(_system)),
      _self,
      _attributeDictionary,
    );
  }, ["self", "attributeDictionary"]),
], [
  ["getElementById"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLndpbmRvdy5kb2N1bWVudC5nZXRFbGVtZW50QnlJZChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _getElementById_2(_document_1(_window_1(_system)), _self);
  }, ["self"]),
], [
  ["querySelector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLndpbmRvdy5kb2N1bWVudC5xdWVyeVNlbGVjdG9yKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _querySelector_2(_document_1(_window_1(_system)), _self);
  }, ["self"]),
]]);
_declareTrait_2("@DOMMatrixReadOnly", "DocumentObjectModel");
_declareMethodList_3(["@DOMMatrixReadOnly"], "DocumentObjectModel", [[
  ["is2D"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlzMkQ7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.is2D;
  }, ["self"]),
], [
  ["isIdentity"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlzSWRlbnRpdHk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.isIdentity;
  }, ["self"]),
], [
  ["transformPoint"],
  ["self", "point"],
  "eyA6c2VsZiA6cG9pbnQgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi50cmFuc2Zvcm1Qb2ludChfcG9pbnQpOz4KCX0=",
  sl.annotateFunction(function (_self, _point) {
    /* Primitive */
    return _self.transformPoint(_point);
  }, ["self", "point"]),
]]);
_declareTrait_2("@DOMPointReadOnly", "DocumentObjectModel");
_declareMethodList_3(["@DOMPointReadOnly"], "DocumentObjectModel", [[
  ["matrixTransform"],
  ["self", "matrix"],
  "eyA6c2VsZiA6bWF0cml4IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYubWF0cml4VHJhbnNmb3JtKF9tYXRyaXgpOz4KCX0=",
  sl.annotateFunction(function (_self, _matrix) {
    /* Primitive */
    return _self.matrixTransform(_matrix);
  }, ["self", "matrix"]),
], [
  ["w"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnc7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.w;
  }, ["self"]),
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLng7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.x;
  }, ["self"]),
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.y;
  }, ["self"]),
], [
  ["z"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLno7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.z;
  }, ["self"]),
]]);
_declareTrait_2("@Element", "DocumentObjectModel");
_declareMethodList_3(["@Element"], "DocumentObjectModel", [[
  ["append"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5hcHBlbmQoLi4uX2FMaXN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _aList) {
    /* Primitive */
    return _self.append(..._aList);
  }, ["self", "aList"]),
], [
  ["attributes"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmF0dHJpYnV0ZXM7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.attributes;
  }, ["self"]),
], [
  ["childElementCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNoaWxkRWxlbWVudENvdW50Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.childElementCount;
  }, ["self"]),
], [
  ["children"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNoaWxkcmVuOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.children;
  }, ["self"]),
], [
  ["classList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsYXNzQXJyYXk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.classArray;
  }, ["self"]),
], [
  ["className"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsYXNzTmFtZTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.className;
  }, ["self"]),
], [
  ["classNameMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsYXNzTmFtZSA9IF9hU3RyaW5nOz4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.className = _aString;
  }, ["self", "aString"]),
], [
  ["getAttribute"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmdldEF0dHJpYnV0ZShfbmFtZSk7PgoJfQ==",
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.getAttribute(_name);
  }, ["self", "name"]),
], [
  ["getBoundingClientRect"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.getBoundingClientRect();
  }, ["self"]),
], [
  ["hasPointerCapture"],
  ["self", "pointerId"],
  "eyA6c2VsZiA6cG9pbnRlcklkIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuaGFzUG9pbnRlckNhcHR1cmUocG9pbnRlcklkKTs+Cgl9",
  sl.annotateFunction(function (_self, _pointerId) {
    /* Primitive */
    return _self.hasPointerCapture(pointerId);
  }, ["self", "pointerId"]),
], [
  ["id"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlkOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.id;
  }, ["self"]),
], [
  ["innerHtml"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlubmVySFRNTDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.innerHTML;
  }, ["self"]),
], [
  ["innerHtmlMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlubmVySFRNTCA9IF9hU3RyaW5nOz4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.innerHTML = _aString;
  }, ["self", "aString"]),
], [
  ["insertAdjacentElement"],
  ["self", "position", "element"],
  "eyA6c2VsZiA6cG9zaXRpb24gOmVsZW1lbnQgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5pbnNlcnRBZGphY2VudEVsZW1lbnQoX3Bvc2l0aW9uLCBfZWxlbWVudCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _position, _element) {
    /* Primitive */
    return _self.insertAdjacentElement(_position, _element);
  }, ["self", "position", "element"]),
], [
  ["insertAdjacentHtml"],
  ["self", "position", "text"],
  "eyA6c2VsZiA6cG9zaXRpb24gOnRleHQgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5pbnNlcnRBZGphY2VudEhUTUwoX3Bvc2l0aW9uLCBfdGV4dCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _position, _text) {
    /* Primitive */
    return _self.insertAdjacentHTML(_position, _text);
  }, ["self", "position", "text"]),
], [
  ["insertAdjacentText"],
  ["self", "where", "data"],
  "eyA6c2VsZiA6d2hlcmUgOmRhdGEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5pbnNlcnRBZGphY2VudFRleHQoX3doZXJlLCBfZGF0YSk7PgoJfQ==",
  sl.annotateFunction(function (_self, _where, _data) {
    /* Primitive */
    return _self.insertAdjacentText(_where, _data);
  }, ["self", "where", "data"]),
], [
  ["localName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxvY2FsTmFtZTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.localName;
  }, ["self"]),
], [
  ["matches"],
  ["self", "selectors"],
  "eyA6c2VsZiA6c2VsZWN0b3JzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYubWF0Y2hlcyhfc2VsZWN0b3JzKTs+Cgl9",
  sl.annotateFunction(function (_self, _selectors) {
    /* Primitive */
    return _self.matches(_selectors);
  }, ["self", "selectors"]),
], [
  ["nextElementSibling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5leHRFbGVtZW50U2libGluZzs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.nextElementSibling;
  }, ["self"]),
], [
  ["outerHtml"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm91dGVySFRNTDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.outerHTML;
  }, ["self"]),
], [
  ["outerHtmlMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm91dGVySFRNTCA9IF9hU3RyaW5nOz4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.outerHTML = _aString;
  }, ["self", "aString"]),
], [
  ["previousElementSibling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnByZXZpb3VzRWxlbWVudFNpYmxpbmc7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.previousElementSibling;
  }, ["self"]),
], [
  ["releasePointerCapture"],
  ["self", "pointerId"],
  "eyA6c2VsZiA6cG9pbnRlcklkIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYucmVsZWFzZVBvaW50ZXJDYXB0dXJlKF9wb2ludGVySWQpOz4KCX0=",
  sl.annotateFunction(function (_self, _pointerId) {
    /* Primitive */
    return _self.releasePointerCapture(_pointerId);
  }, ["self", "pointerId"]),
], [
  ["remove"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJlbW92ZSgpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.remove();
  }, ["self"]),
], [
  ["removeAllChildrenInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGlsZHJlbi5odG1sQ29sbGVjdGlvblRvTGlzdC5kbyB7IDplYWNoIHwKCQkJZWFjaC5yZW1vdmUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _do_2(
      _htmlCollectionToList_1(_children_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _remove_1(_each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["removeAttribute"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJlbW92ZUF0dHJpYnV0ZShfYVN0cmluZyk7PgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.removeAttribute(_aString);
  }, ["self", "aString"]),
], [
  ["setAttribute"],
  ["self", "name", "value"],
  "eyA6c2VsZiA6bmFtZSA6dmFsdWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5zZXRBdHRyaWJ1dGUoX25hbWUsIF92YWx1ZSk7PgoJfQ==",
  sl.annotateFunction(function (_self, _name, _value) {
    /* Primitive */
    return _self.setAttribute(_name, _value);
  }, ["self", "name", "value"]),
], [
  ["setAttributeNS"],
  ["self", "namespace", "name", "value"],
  "eyA6c2VsZiA6bmFtZXNwYWNlIDpuYW1lIDp2YWx1ZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNldEF0dHJpYnV0ZU5TKF9uYW1lc3BhY2UsIF9uYW1lLCBfdmFsdWUpOz4KCX0=",
  sl.annotateFunction(function (_self, _namespace, _name, _value) {
    /* Primitive */
    return _self.setAttributeNS(_namespace, _name, _value);
  }, ["self", "namespace", "name", "value"]),
], [
  ["setAttributes"],
  ["self", "aDictionary"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgfAoJCWFEaWN0aW9uYXJ5LndpdGhJbmRleERvIHsgOnZhbHVlIDprZXkgfAoJCQlzZWxmLnNldEF0dHJpYnV0ZShrZXksIHZhbHVlKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aDictionary) {
    /* Statements */
    return _withIndexDo_2(
      _aDictionary,
      sl.annotateFunction(function (_value, _key) {
        /* Statements */
        return _setAttribute_3(_self, _key, _value);
      }, ["value", "key"]),
    );
  }, ["self", "aDictionary"]),
], [
  ["setAttributesNS"],
  ["self", "namespace", "aDictionary"],
  "eyA6c2VsZiA6bmFtZXNwYWNlIDphRGljdGlvbmFyeSB8CgkJYURpY3Rpb25hcnkud2l0aEluZGV4RG8geyA6dmFsdWUgOmtleSB8CgkJCXNlbGYuc2V0QXR0cmlidXRlTlMobmFtZXNwYWNlLCBrZXksIHZhbHVlKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _namespace, _aDictionary) {
    /* Statements */
    return _withIndexDo_2(
      _aDictionary,
      sl.annotateFunction(function (_value, _key) {
        /* Statements */
        return _setAttributeNS_4(_self, _namespace, _key, _value);
      }, ["value", "key"]),
    );
  }, ["self", "namespace", "aDictionary"]),
], [
  ["setPointerCapture"],
  ["self", "pointerId"],
  "eyA6c2VsZiA6cG9pbnRlcklkIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuc2V0UG9pbnRlckNhcHR1cmUoX3BvaW50ZXJJZCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _pointerId) {
    /* Primitive */
    return _self.setPointerCapture(_pointerId);
  }, ["self", "pointerId"]),
], [
  ["tagName"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRhZ05hbWU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.tagName;
  }, ["self"]),
]]);
_declareTrait_2("@HtmlCollection", "DocumentObjectModel");
_declareMethodList_3(["@HtmlCollection"], "DocumentObjectModel", [[
  ["List", "htmlCollectionToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIEFycmF5LmZyb20oX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Array.from(_self);
  }, ["self"]),
], [
  ["at"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkvKiBPbmUtaW5kZXhlZCAqLwoJCXNlbGYuaXRlbShhbkludGVnZXIgLSAxKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _item_2(_self, _hyphenMinus_2(_anInteger, 1n));
  }, ["self", "anInteger"]),
], [
  ["item"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuaXRlbShfYW5JbnRlZ2VyKTs+Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.item(_anInteger);
  }, ["self", "anInteger"]),
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxlbmd0aDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.length;
  }, ["self"]),
], [
  ["namedItem"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5hbWVkSXRlbShfYVN0cmluZyk7PgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.namedItem(_aString);
  }, ["self", "aString"]),
]]);
_declareTrait_2("@HtmlElement", "DocumentObjectModel");
_declareMethodList_3(["@HtmlElement"], "DocumentObjectModel", [[
  ["accessKey"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmFjY2Vzc0tleTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.accessKey;
  }, ["self"]),
], [
  ["accessKeyMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmFjY2Vzc0tleSA9IF9hU3RyaW5nOz4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.accessKey = _aString;
  }, ["self", "aString"]),
], [
  ["blur"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmJsdXIoKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.blur();
  }, ["self"]),
], [
  ["click"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsaWNrKCk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.click();
  }, ["self"]),
], [
  ["computedStyle"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIGdsb2JhbFRoaXMuZ2V0Q29tcHV0ZWRTdHlsZShfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return globalThis.getComputedStyle(_self);
  }, ["self"]),
], [
  ["contentEditable"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbnRlbnRFZGl0YWJsZTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.contentEditable;
  }, ["self"]),
], [
  ["contentEditableMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbnRlbnRFZGl0YWJsZSA9IF9hU3RyaW5nOz4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.contentEditable = _aString;
  }, ["self", "aString"]),
], [
  ["crossOrigin"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogVmFsaWQgYXQgPGF1ZGlvPiwgPGltZz4sIDxsaW5rPiwgPHNjcmlwdD4sIGFuZCA8dmlkZW8+ICovCgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNyb3Nzb3JpZ2luOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.crossorigin;
  }, ["self"]),
], [
  ["crossOriginMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNyb3Nzb3JpZ2luID0gX2FTdHJpbmc7PgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.crossorigin = _aString;
  }, ["self", "aString"]),
], [
  ["focus"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmZvY3VzKG9wdGlvbnMpOz4KCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Primitive */
    return _self.focus(options);
  }, ["self", "options"]),
], [
  ["focus"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmZvY3VzKCk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.focus();
  }, ["self"]),
], [
  ["innerText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlubmVyVGV4dDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.innerText;
  }, ["self"]),
], [
  ["innerTextMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlubmVyVGV4dCA9IF9hU3RyaW5nOz4KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.innerText = _aString;
  }, ["self", "aString"]),
], [
  ["isContentEditable"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlzQ29udGVudEVkaXRhYmxlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.isContentEditable;
  }, ["self"]),
], [
  ["isHtmlElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["style"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnN0eWxlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.style;
  }, ["self"]),
], [
  ["tabIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRhYkluZGV4Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.tabIndex;
  }, ["self"]),
], [
  ["tabIndexMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYudGFiSW5kZXggPSBfYW5JbnRlZ2VyOz4KCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.tabIndex = _anInteger;
  }, ["self", "anInteger"]),
], [
  ["title"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRpdGxlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.title;
  }, ["self"]),
], [
  ["titleMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRpdGxlID0gX2FTdHJpbmc7PgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.title = _aString;
  }, ["self", "aString"]),
]]);
_declareMethodList_3(["@Object"], "DocumentObjectModel", [[
  ["isHtmlElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
]]);
_declareTrait_2("@MouseEvent", "DocumentObjectModel");
_declareMethodList_3(["@MouseEvent"], "DocumentObjectModel", [[
  ["buttons"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmJ1dHRvbnM7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.buttons;
  }, ["self"]),
], [
  ["clientX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsaWVudFg7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.clientX;
  }, ["self"]),
], [
  ["clientY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsaWVudFk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.clientY;
  }, ["self"]),
], [
  ["layerX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxheWVyWDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.layerX;
  }, ["self"]),
], [
  ["layerY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxheWVyWTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.layerY;
  }, ["self"]),
], [
  ["movementX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm1vdmVtZW50WDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.movementX;
  }, ["self"]),
], [
  ["movementY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm1vdmVtZW50WTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.movementY;
  }, ["self"]),
], [
  ["offsetX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm9mZnNldFg7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.offsetX;
  }, ["self"]),
], [
  ["offsetY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm9mZnNldFk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.offsetY;
  }, ["self"]),
], [
  ["pageX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnBhZ2VYOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.pageX;
  }, ["self"]),
], [
  ["pageY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnBhZ2VZOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.pageY;
  }, ["self"]),
], [
  ["screenX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNjcmVlblg7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.screenX;
  }, ["self"]),
], [
  ["screenY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNjcmVlblk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.screenY;
  }, ["self"]),
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLng7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.x;
  }, ["self"]),
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.y;
  }, ["self"]),
]]);
_declareTrait_2("@Node", "DocumentObjectModel");
_declareMethodList_3(["@Node"], "DocumentObjectModel", [[
  ["appendChild"],
  ["self", "aChild"],
  "eyA6c2VsZiA6YUNoaWxkIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuYXBwZW5kQ2hpbGQoX2FDaGlsZCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _aChild) {
    /* Primitive */
    return _self.appendChild(_aChild);
  }, ["self", "aChild"]),
], [
  ["appendChildren"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWFMaXN0LmRvIHsgOmVhY2ggfAoJCQlzZWxmLmFwcGVuZENoaWxkKGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    return _do_2(
      _aList,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _appendChild_2(_self, _each);
      }, ["each"]),
    );
  }, ["self", "aList"]),
], [
  ["childNodes"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNoaWxkTm9kZXM7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.childNodes;
  }, ["self"]),
], [
  ["cloneNode"],
  ["self", "deep"],
  "eyA6c2VsZiA6ZGVlcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsb25lTm9kZShfZGVlcCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _deep) {
    /* Primitive */
    return _self.cloneNode(_deep);
  }, ["self", "deep"]),
], [
  ["firstChild"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmZpcnN0Q2hpbGQ7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.firstChild;
  }, ["self"]),
], [
  ["isAllWhiteSpace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50ZXh0Q29udGVudC5pc0FsbFdoaXRlU3BhY2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isAllWhiteSpace_1(_textContent_1(_self));
  }, ["self"]),
], [
  ["isAttribute"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub2RlVHlwZSA9IDIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_nodeType_1(_self), 2n);
  }, ["self"]),
], [
  ["isCData"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub2RlVHlwZSA9IDQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_nodeType_1(_self), 4n);
  }, ["self"]),
], [
  ["isComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub2RlVHlwZSA9IDgKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_nodeType_1(_self), 8n);
  }, ["self"]),
], [
  ["isCommentOrWhiteSpace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NvbW1lbnQgfCB7CgkJCXNlbGYuaXNUZXh0ICYgewoJCQkJc2VsZi5pc0FsbFdoaXRlU3BhY2UKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isComment_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isText_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _isAllWhiteSpace_1(_self);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub2RlVHlwZSA9IDEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_nodeType_1(_self), 1n);
  }, ["self"]),
], [
  ["isText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub2RlVHlwZSA9IDMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_nodeType_1(_self), 3n);
  }, ["self"]),
], [
  ["nextSibling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5leHRTaWJsaW5nOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.nextSibling;
  }, ["self"]),
], [
  ["nodeType"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5vZGVUeXBlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.nodeType;
  }, ["self"]),
], [
  ["nodeValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5vZGVWYWx1ZTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.nodeValue;
  }, ["self"]),
], [
  ["normalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5vcm1hbGl6ZSgpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.normalize();
  }, ["self"]),
], [
  ["parentElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnBhcmVudEVsZW1lbnQ7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.parentElement;
  }, ["self"]),
], [
  ["parentNode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnBhcmVudE5vZGU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.parentNode;
  }, ["self"]),
], [
  ["previousSibling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnByZXZpb3VzU2libGluZzs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.previousSibling;
  }, ["self"]),
], [
  ["textContent"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRleHRDb250ZW50Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.textContent;
  }, ["self"]),
], [
  ["textContentMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRleHRDb250ZW50ID0gX2FTdHJpbmc7PgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.textContent = _aString;
  }, ["self", "aString"]),
]]);
_declareTrait_2("@StyleSheet", "DocumentObjectModel");
_declareMethodList_3(["@StyleSheet"], "DocumentObjectModel", [[
  ["href"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmhyZWY7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.href;
  }, ["self"]),
], [
  ["title"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRpdGxlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.title;
  }, ["self"]),
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnR5cGU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.type;
  }, ["self"]),
]]);
_declareTrait_2("@Text", "DocumentObjectModel");
_declareMethodList_3(["@Text"], "DocumentObjectModel", [[
  ["assignedSlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmFzc2lnbmVkU2xvdDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.assignedSlot;
  }, ["self"]),
], [
  ["splitText"],
  ["self", "offset"],
  "eyA6c2VsZiA6b2Zmc2V0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuc3BsaXRUZXh0KF9vZmZzZXQpOz4KCX0=",
  sl.annotateFunction(function (_self, _offset) {
    /* Primitive */
    return _self.splitText(_offset);
  }, ["self", "offset"]),
], [
  ["wholeText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLndob2xlVGV4dDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.wholeText;
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5hbWU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
], [
  ["ownerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm93bmVyRWxlbWVudDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.ownerElement;
  }, ["self"]),
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnZhbHVlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.value;
  }, ["self"]),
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
  "eyA6c2VsZiA6eDEgOnkxIDp4MiA6eTIgOnJhZGl1cyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmFyY1RvKF94MSwgX3kxLCBfeDIsIF95MiwgX3JhZGl1cyk7PgoJfQ==",
  sl.annotateFunction(function (_self, _x1, _y1, _x2, _y2, _radius) {
    /* Primitive */
    return _self.arcTo(_x1, _y1, _x2, _y2, _radius);
  }, ["self", "x1", "y1", "x2", "y2", "radius"]),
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
  "eyA6c2VsZiA6eCA6eSA6cmFkaXVzWCA6cmFkaXVzWSA6cm90YXRpb24gOnN0YXJ0QW5nbGUgOmVuZEFuZ2xlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuZWxsaXBzZShfeCwgX3ksIF9yYWRpdXNYLCBfcmFkaXVzWSwgX3JvdGF0aW9uLCBfc3RhcnRBbmdsZSwgX2VuZEFuZ2xlKTs+Cgl9",
  sl.annotateFunction(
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
      /* Primitive */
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
  ),
], [
  ["fill"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmZpbGwoKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.fill();
  }, ["self"]),
], [
  ["fillStyle"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmZpbGxTdHlsZTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.fillStyle;
  }, ["self"]),
], [
  ["fillStyleMutateInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5maWxsU3R5bGUgPSBfYW5PYmplY3Q7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self.fillStyle = _anObject;
  }, ["self", "anObject"]),
], [
  ["moveTo"],
  ["self", "x", "y"],
  "eyA6c2VsZiA6eCA6eSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm1vdmVUbyhfeCwgX3kpOz4KCX0=",
  sl.annotateFunction(function (_self, _x, _y) {
    /* Primitive */
    return _self.moveTo(_x, _y);
  }, ["self", "x", "y"]),
], [
  ["rotate"],
  ["self", "angle"],
  "eyA6c2VsZiA6YW5nbGUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5yb3RhdGUoX2FuZ2xlKTs+Cgl9",
  sl.annotateFunction(function (_self, _angle) {
    /* Primitive */
    return _self.rotate(_angle);
  }, ["self", "angle"]),
], [
  ["transform"],
  ["self", "a", "b", "c", "d", "e", "f"],
  "eyA6c2VsZiA6YSA6YiA6YyA6ZCA6ZSA6ZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRyYW5zZm9ybShfYSwgX2IsIF9jLCBfZCwgX2UsIF9mKTs+Cgl9",
  sl.annotateFunction(function (_self, _a, _b, _c, _d, _e, _f) {
    /* Primitive */
    return _self.transform(_a, _b, _c, _d, _e, _f);
  }, ["self", "a", "b", "c", "d", "e", "f"]),
], [
  ["translate"],
  ["self", "x", "y"],
  "eyA6c2VsZiA6eCA6eSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRyYW5zbGF0ZShfeCwgX3kpOz4KCX0=",
  sl.annotateFunction(function (_self, _x, _y) {
    /* Primitive */
    return _self.translate(_x, _y);
  }, ["self", "x", "y"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsaXBib2FyZERhdGE7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.clipboardData;
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnN0eWxlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.style;
  }, ["self"]),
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
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _item_2(_self, _hyphenMinus_2(_index, 1n));
  }, ["self", "index"]),
], [
  ["item"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5pdGVtKF9pbmRleCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self.item(_index);
  }, ["self", "index"]),
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxlbmd0aDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.length;
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sZW5ndGgKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _length_1(_self);
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIFsuLi5fc2VsZi5jc3NSdWxlc107PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return [..._self.cssRules];
  }, ["self"]),
], [
  ["cssRules"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNzc1J1bGVzOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.cssRules;
  }, ["self"]),
], [
  ["deleteRule"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5kZWxldGVSdWxlKF9pbmRleCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self.deleteRule(_index);
  }, ["self", "index"]),
], [
  ["insertRule"],
  ["self", "rule", "index"],
  "eyA6c2VsZiA6cnVsZSA6aW5kZXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5pbnNlcnRSdWxlKF9ydWxlLCBfaW5kZXgpOz4KCX0=",
  sl.annotateFunction(function (_self, _rule, _index) {
    /* Primitive */
    return _self.insertRule(_rule, _index);
  }, ["self", "rule", "index"]),
], [
  ["insertRule"],
  ["self", "rule"],
  "eyA6c2VsZiA6cnVsZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmluc2VydFJ1bGUoX3J1bGUpOz4KCX0=",
  sl.annotateFunction(function (_self, _rule) {
    /* Primitive */
    return _self.insertRule(_rule);
  }, ["self", "rule"]),
], [
  ["replace"],
  ["self", "text"],
  "eyA6c2VsZiA6dGV4dCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJlcGxhY2UoX3RleHQpOz4KCX0=",
  sl.annotateFunction(function (_self, _text) {
    /* Primitive */
    return _self.replace(_text);
  }, ["self", "text"]),
], [
  ["replaceSync"],
  ["self", "text"],
  "eyA6c2VsZiA6dGV4dCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJlcGxhY2VTeW5jKF90ZXh0KTs+Cgl9",
  sl.annotateFunction(function (_self, _text) {
    /* Primitive */
    return _self.replaceSync(_text);
  }, ["self", "text"]),
]]);
_declareMethodList_3(["Void"], "DocumentObjectModel", [[
  ["CssStyleSheet"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBuZXcgQ1NTU3R5bGVTaGVldCgpOz4KCX0=",
  sl.annotateFunction(function () {
    /* Primitive */
    return new CSSStyleSheet();
  }, []),
]]);
_declareMethodList_3(["Record"], "DocumentObjectModel", [[
  ["CssStyleSheet"],
  ["options"],
  "eyA6b3B0aW9ucyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIG5ldyBDU1NTdHlsZVNoZWV0KF9vcHRpb25zKTs+Cgl9",
  sl.annotateFunction(function (_options) {
    /* Primitive */
    return new CSSStyleSheet(_options);
  }, ["options"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmRldGFpbDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.detail;
  }, ["self"]),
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
  "eyA6c2VsZiA6Zm9ybWF0IHwgIDxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5nZXREYXRhKF9mb3JtYXQpOz4KCX0=",
  sl.annotateFunction(function (_self, _format) {
    /* Primitive */
    return _self.getData(_format);
  }, ["self", "format"]),
]]);
_declareMethodList_3(["String"], "DocumentObjectModel", [[
  ["CustomEvent"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIG5ldyBDdXN0b21FdmVudChfc2VsZiwgX29wdGlvbnMpOz4KCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Primitive */
    return new CustomEvent(_self, _options);
  }, ["self", "options"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIG5ldyBET01NYXRyaXgoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new DOMMatrix(_self);
  }, ["self"]),
], [
  ["DOMMatrixReadOnly"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIG5ldyBET01NYXRyaXhSZWFkT25seShfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new DOMMatrixReadOnly(_self);
  }, ["self"]),
]]);
_declareType_6("DOMParser", true, "DocumentObjectModel", ["@Object"], [], null);
_declareMethodList_3(["DOMParser"], "DocumentObjectModel", [[
  ["parseFromString"],
  ["self", "aString", "mimeType"],
  "eyA6c2VsZiA6YVN0cmluZyA6bWltZVR5cGUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5wYXJzZUZyb21TdHJpbmcoX2FTdHJpbmcsIF9taW1lVHlwZSk7PgoJfQ==",
  sl.annotateFunction(function (_self, _aString, _mimeType) {
    /* Primitive */
    return _self.parseFromString(_aString, _mimeType);
  }, ["self", "aString", "mimeType"]),
]]);
_declareMethodList_3(["Void"], "DocumentObjectModel", [[
  ["DOMParser"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBuZXcgRE9NUGFyc2VyKCk7PgoJfQ==",
  sl.annotateFunction(function () {
    /* Primitive */
    return new DOMParser();
  }, []),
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
  "eyA6c2VsZiA6eSA6eiA6dyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIG5ldyBET01Qb2ludChfc2VsZiwgX3ksIF96LCBfdyk7PgoJfQ==",
  sl.annotateFunction(function (_self, _y, _z, _w) {
    /* Primitive */
    return new DOMPoint(_self, _y, _z, _w);
  }, ["self", "y", "z", "w"]),
], [
  ["DOMPointReadOnly"],
  ["self", "y", "z", "w"],
  "eyA6c2VsZiA6eSA6eiA6dyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIG5ldyBET01Qb2ludFJlYWRPbmx5KF9zZWxmLCBfeSwgX3osIF93KTs+Cgl9",
  sl.annotateFunction(function (_self, _y, _z, _w) {
    /* Primitive */
    return new DOMPointReadOnly(_self, _y, _z, _w);
  }, ["self", "y", "z", "w"]),
]]);
_declareMethodList_3(["Record"], "DocumentObjectModel", [[
  ["DOMPointReadOnly"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIERPTVBvaW50UmVhZE9ubHkuZnJvbVBvaW50KF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return DOMPointReadOnly.fromPoint(_self);
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsb25lUmFuZ2UoKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.cloneRange();
  }, ["self"]),
], [
  ["commonAncestorContainer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbW1vbkFuY2VzdG9yQ29udGFpbmVyOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.commonAncestorContainer;
  }, ["self"]),
], [
  ["createContextualFragment"],
  ["self", "tagString"],
  "eyA6c2VsZiA6dGFnU3RyaW5nIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuY3JlYXRlQ29udGV4dHVhbEZyYWdtZW50KF90YWdTdHJpbmcpOz4KCX0=",
  sl.annotateFunction(function (_self, _tagString) {
    /* Primitive */
    return _self.createContextualFragment(_tagString);
  }, ["self", "tagString"]),
], [
  ["deleteContents"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmRlbGV0ZUNvbnRlbnRzKCk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.deleteContents();
  }, ["self"]),
], [
  ["endContainer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmVuZENvbnRhaW5lcjs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.endContainer;
  }, ["self"]),
], [
  ["endOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogT25lLWluZGV4ZWQgKi8KCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuZW5kT2Zmc2V0ICsgMTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.endOffset + 1;
  }, ["self"]),
], [
  ["insertNode"],
  ["self", "aNode"],
  "eyA6c2VsZiA6YU5vZGUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5pbnNlcnROb2RlKF9hTm9kZSk7PgoJfQ==",
  sl.annotateFunction(function (_self, _aNode) {
    /* Primitive */
    return _self.insertNode(_aNode);
  }, ["self", "aNode"]),
], [
  ["isInTextAreaElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGFydENvbnRhaW5lci5pc0VsZW1lbnQgJiB7CgkJCXNlbGYuc3RhcnRDb250YWluZXIuY2hpbGROb2Rlc1tzZWxmLnN0YXJ0T2Zmc2V0XS5pc0hUTUxUZXh0QXJlYUVsZW1lbnQKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isElement_1(_startContainer_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _isHTMLTextAreaElement_1(
          _at_2(_childNodes_1(_startContainer_1(_self)), _startOffset_1(_self)),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["selectNodeContents"],
  ["self", "aNode"],
  "eyA6c2VsZiA6YU5vZGUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5zZWxlY3ROb2RlQ29udGVudHMoX2FOb2RlKTs+Cgl9",
  sl.annotateFunction(function (_self, _aNode) {
    /* Primitive */
    return _self.selectNodeContents(_aNode);
  }, ["self", "aNode"]),
], [
  ["setEnd"],
  ["self", "endNode", "endOffset"],
  "eyA6c2VsZiA6ZW5kTm9kZSA6ZW5kT2Zmc2V0IHwKCQkvKiBPbmUtaW5kZXhlZCAqLwoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5zZXRFbmQoX2VuZE5vZGUsIF9lbmRPZmZzZXQgLSAxKTs+Cgl9",
  sl.annotateFunction(function (_self, _endNode, _endOffset) {
    /* Primitive */
    return _self.setEnd(_endNode, _endOffset - 1);
  }, ["self", "endNode", "endOffset"]),
], [
  ["setStart"],
  ["self", "startNode", "startOffset"],
  "eyA6c2VsZiA6c3RhcnROb2RlIDpzdGFydE9mZnNldCB8CgkJLyogT25lLWluZGV4ZWQgKi8KCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuc2V0U3RhcnQoX3N0YXJ0Tm9kZSwgX3N0YXJ0T2Zmc2V0IC0gMSk7PgoJfQ==",
  sl.annotateFunction(function (_self, _startNode, _startOffset) {
    /* Primitive */
    return _self.setStart(_startNode, _startOffset - 1);
  }, ["self", "startNode", "startOffset"]),
], [
  ["startContainer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnN0YXJ0Q29udGFpbmVyOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.startContainer;
  }, ["self"]),
], [
  ["startOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogT25lLWluZGV4ZWQgKi8KCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuc3RhcnRPZmZzZXQgKyAxOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.startOffset + 1;
  }, ["self"]),
], [
  ["toString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRvU3RyaW5nKCk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.toString();
  }, ["self"]),
]]);
_declareType_6("DOMRect", true, "DocumentObjectModel", ["@Object"], [], null);
_declareMethodList_3(["DOMRect"], "DocumentObjectModel", [[
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmhlaWdodDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.height;
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWyd4JyAneScgJ3dpZHRoJyAnaGVpZ2h0J10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["x", "y", "width", "height"];
  }, ["self"]),
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLndpZHRoOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.width;
  }, ["self"]),
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLng7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.x;
  }, ["self"]),
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.y;
  }, ["self"]),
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
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmFkZChfYVN0cmluZyk7PgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.add(_aString);
  }, ["self", "aString"]),
], [
  ["contains"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbnRhaW5zKF9hU3RyaW5nKTs+Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.contains(_aString);
  }, ["self", "aString"]),
], [
  ["remove"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJlbW92ZShfYVN0cmluZyk7PgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.remove(_aString);
  }, ["self", "aString"]),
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
  "eyA6c2VsZiA6Y29udGV4dFR5cGUgOmNvbnRleHRBdHRyaWJ1dGVzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuZ2V0Q29udGV4dChfY29udGV4dFR5cGUsIF9jb250ZXh0QXR0cmlidXRlcyk7PgoJfQ==",
  sl.annotateFunction(function (_self, _contextType, _contextAttributes) {
    /* Primitive */
    return _self.getContext(_contextType, _contextAttributes);
  }, ["self", "contextType", "contextAttributes"]),
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmhlaWdodDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.height;
  }, ["self"]),
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLndpZHRoOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.width;
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsb3NlKCk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.close();
  }, ["self"]),
], [
  ["show"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNob3coKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.show();
  }, ["self"]),
], [
  ["showModal"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNob3dNb2RhbCgpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.showModal();
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnZhbHVlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.value;
  }, ["self"]),
], [
  ["complete"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbXBsZXRlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.complete;
  }, ["self"]),
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmhlaWdodDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.height;
  }, ["self"]),
], [
  ["src"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNyYzs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.src;
  }, ["self"]),
], [
  ["srcMutateInPlace"],
  ["self", "url"],
  "eyA6c2VsZiA6dXJsIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuc3JjID0gX3VybDs+Cgl9",
  sl.annotateFunction(function (_self, _url) {
    /* Primitive */
    return _self.src = _url;
  }, ["self", "url"]),
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLndpZHRoOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.width;
  }, ["self"]),
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLng7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.x;
  }, ["self"]),
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.y;
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "DocumentObjectModel", [[
  ["Image"],
  ["self", "height"],
  "eyA6c2VsZiA6aGVpZ2h0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gbmV3IEltYWdlKF9zZWxmLCBfaGVpZ2h0KTs+Cgl9",
  sl.annotateFunction(function (_self, _height) {
    /* Primitive */
    return new Image(_self, _height);
  }, ["self", "height"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNlbGVjdGlvbkVuZDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.selectionEnd;
  }, ["self"]),
], [
  ["selectionStart"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNlbGVjdGlvblN0YXJ0Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.selectionStart;
  }, ["self"]),
], [
  ["setSelectionRange"],
  ["self", "selectionStart", "selectionEnd"],
  "eyA6c2VsZiA6c2VsZWN0aW9uU3RhcnQgOnNlbGVjdGlvbkVuZCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNldFNlbGVjdGlvblJhbmdlKHNlbGVjdGlvblN0YXJ0LCBzZWxlY3Rpb25FbmQpOz4KCX0=",
  sl.annotateFunction(function (_self, _selectionStart, _selectionEnd) {
    /* Primitive */
    return _self.setSelectionRange(selectionStart, selectionEnd);
  }, ["self", "selectionStart", "selectionEnd"]),
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnR5cGU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.type;
  }, ["self"]),
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnZhbHVlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.value;
  }, ["self"]),
], [
  ["valueMutateInPlace"],
  ["self", "aValue"],
  "eyA6c2VsZiA6YVZhbHVlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYudmFsdWUgPSBfYVZhbHVlOz4KCX0=",
  sl.annotateFunction(function (_self, _aValue) {
    /* Primitive */
    return _self.value = _aValue;
  }, ["self", "aValue"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmluZGV4Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.index;
  }, ["self"]),
], [
  ["label"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxhYmVsOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.label;
  }, ["self"]),
], [
  ["selected"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNlbGVjdGVkOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.selected;
  }, ["self"]),
], [
  ["text"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRleHQ7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.text;
  }, ["self"]),
], [
  ["textMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRleHQgPSBfYVN0cmluZzs+Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.text = _aString;
  }, ["self", "aString"]),
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnZhbHVlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.value;
  }, ["self"]),
], [
  ["valueMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnZhbHVlID0gX2FTdHJpbmc7PgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.value = _aString;
  }, ["self", "aString"]),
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
  "eyA6c2VsZiA6aXRlbSA6YmVmb3JlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuYWRkKF9pdGVtLCBfYmVmb3JlKTs+Cgl9",
  sl.annotateFunction(function (_self, _item, _before) {
    /* Primitive */
    return _self.add(_item, _before);
  }, ["self", "item", "before"]),
], [
  ["deselect"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZWxlY3RlZEluZGV4IDo9IC0xCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _selectedIndexMutateInPlace_2(_self, -1n);
  }, ["self"]),
], [
  ["indexOf"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5pc0VtcHR5LmlmIHsKCQkJLTEKCQl9IHsKCQkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCQkwLnRvRG8oc2VsZi5sZW5ndGggLSAxKSB7IDppbmRleCB8CgkJCQkJKHNlbGYub3B0aW9ucy5pdGVtKGluZGV4KS52YWx1ZSA9IGFTdHJpbmcpLmlmVHJ1ZSB7CgkJCQkJCWluZGV4LnJldHVybgoJCQkJCX0KCQkJCX07CgkJCQktMQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_aString),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _withReturn_1(sl.annotateFunction(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Function definition: _return_1",
          ); /* Statements */
          _toDo_3(
            0n,
            _hyphenMinus_2(_length_1(_self), 1n),
            sl.annotateFunction(function (_index) {
              /* Statements */
              return _ifTrue_2(
                _equalsSign_2(
                  _value_1(_item_2(_options_1(_self), _index)),
                  _aString,
                ),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(_index);
                }, []),
              );
            }, ["index"]),
          );
          return -1n;
        }, ["return/1"]));
      }, []),
    );
  }, ["self", "aString"]),
], [
  ["item"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuaXRlbShfYW5JbnRlZ2VyKTs+Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.item(_anInteger);
  }, ["self", "anInteger"]),
], [
  ["labels"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxhYmVsczs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.labels;
  }, ["self"]),
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxlbmd0aDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.length;
  }, ["self"]),
], [
  ["lengthMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYubGVuZ3RoID0gX2FuSW50ZWdlcjs+Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.length = _anInteger;
  }, ["self", "anInteger"]),
], [
  ["options"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm9wdGlvbnM7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.options;
  }, ["self"]),
], [
  ["remove"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYucmVtb3ZlKF9hbkludGVnZXIpOz4KCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.remove(_anInteger);
  }, ["self", "anInteger"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sZW5ndGggOj0gMAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lengthMutateInPlace_2(_self, 0n);
  }, ["self"]),
], [
  ["select"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5zZWxlY3RlZEluZGV4IDo9IHNlbGYuaW5kZXhPZihhU3RyaW5nKQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _selectedIndexMutateInPlace_2(_self, _indexOf_2(_self, _aString));
  }, ["self", "aString"]),
], [
  ["selectedIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNlbGVjdGVkSW5kZXg7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.selectedIndex;
  }, ["self"]),
], [
  ["selectedIndexMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuc2VsZWN0ZWRJbmRleCA9IF9hbkludGVnZXI7PgoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.selectedIndex = _anInteger;
  }, ["self", "anInteger"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNpemU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.size;
  }, ["self"]),
], [
  ["sizeMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuc2l6ZSA9IF9hbkludGVnZXI7PgoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.size = _anInteger;
  }, ["self", "anInteger"]),
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnR5cGU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.type;
  }, ["self"]),
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2VsZWN0ZWRJbmRleCA9IC0xKS5pZiB7CgkJCScnCgkJfSB7CgkJCXNlbGYuaXRlbShzZWxmLnNlbGVjdGVkSW5kZXgpLnZhbHVlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_selectedIndex_1(_self), -1n),
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _value_1(_item_2(_self, _selectedIndex_1(_self)));
      }, []),
    );
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNhcHRpb247PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.caption;
  }, ["self"]),
], [
  ["rows"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJvd3M7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.rows;
  }, ["self"]),
], [
  ["toHtmlTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "DocumentObjectModel", []);
_declareMethodList_3(["Association"], "DocumentObjectModel", [[
  ["toHtmlRow"],
  ["self", "toString/1"],
  "eyA6c2VsZiA6dG9TdHJpbmcvMSB8CgkJc2VsZi5rZXlBbmRWYWx1ZS50b0h0bWxSb3codG9TdHJpbmcvMSkKCX0=",
  sl.annotateFunction(function (_self, _toString_1) {
    sl.splArityCheck(
      _toString_1,
      1,
      "Function definition: _self, _toString_1",
    ); /* Statements */
    return _toHtmlRow_2(_keyAndValue_1(_self), _toString_1);
  }, ["self", "toString/1"]),
]]);
_declareMethodList_3(["Record"], "DocumentObjectModel", [[
  ["toHtmlTable"],
  ["self", "toString/1"],
  "eyA6c2VsZiA6dG9TdHJpbmcvMSB8CgkJc2VsZi5hc3NvY2lhdGlvbnMudG9IdG1sVGFibGUodG9TdHJpbmcvMSkKCX0=",
  sl.annotateFunction(function (_self, _toString_1) {
    sl.splArityCheck(
      _toString_1,
      1,
      "Function definition: _self, _toString_1",
    ); /* Statements */
    return _toHtmlTable_2(_associations_1(_self), _toString_1);
  }, ["self", "toString/1"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNlbGxJbmRleDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.cellIndex;
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbnRlbnQ7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.content;
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbHM7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.cols;
  }, ["self"]),
], [
  ["colsMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuY29scyA9IF9hbkludGVnZXI7PgoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.cols = _anInteger;
  }, ["self", "anInteger"]),
], [
  ["readOnly"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJlYWRPbmx5Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.readOnly;
  }, ["self"]),
], [
  ["readOnlyMutateInPlace"],
  ["self", "aBoolean"],
  "eyA6c2VsZiA6YUJvb2xlYW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5yZWFkT25seSA9IF9hQm9vbGVhbjs+Cgl9",
  sl.annotateFunction(function (_self, _aBoolean) {
    /* Primitive */
    return _self.readOnly = _aBoolean;
  }, ["self", "aBoolean"]),
], [
  ["rows"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJvd3M7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.rows;
  }, ["self"]),
], [
  ["rowsMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYucm93cyA9IF9hbkludGVnZXI7PgoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.rows = _anInteger;
  }, ["self", "anInteger"]),
], [
  ["selectionEnd"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNlbGVjdGlvbkVuZDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.selectionEnd;
  }, ["self"]),
], [
  ["selectionStart"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNlbGVjdGlvblN0YXJ0Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.selectionStart;
  }, ["self"]),
], [
  ["setRangeText"],
  ["self", "replacement", "startSelection", "endSelection", "selectMode"],
  "eyA6c2VsZiA6cmVwbGFjZW1lbnQgOnN0YXJ0U2VsZWN0aW9uIDplbmRTZWxlY3Rpb24gOnNlbGVjdE1vZGUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5zZXRSYW5nZVRleHQoX3JlcGxhY2VtZW50LCBfc3RhcnRTZWxlY3Rpb24sIF9lbmRTZWxlY3Rpb24sIF9zZWxlY3RNb2RlKTs+Cgl9",
  sl.annotateFunction(
    function (
      _self,
      _replacement,
      _startSelection,
      _endSelection,
      _selectMode,
    ) {
      /* Primitive */
      return _self.setRangeText(
        _replacement,
        _startSelection,
        _endSelection,
        _selectMode,
      );
    },
    ["self", "replacement", "startSelection", "endSelection", "selectMode"],
  ),
], [
  ["setSelectionRange"],
  ["self", "i", "j"],
  "eyA6c2VsZiA6aSA6aiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNldFNlbGVjdGlvblJhbmdlKF9pLCBfaik7PgoJfQ==",
  sl.annotateFunction(function (_self, _i, _j) {
    /* Primitive */
    return _self.setSelectionRange(_i, _j);
  }, ["self", "i", "j"]),
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnR5cGU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.type;
  }, ["self"]),
], [
  ["value"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnZhbHVlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.value;
  }, ["self"]),
], [
  ["valueMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnZhbHVlID0gX2FTdHJpbmc7PgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.value = _aString;
  }, ["self", "aString"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNsb3NlKCk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.close();
  }, ["self"]),
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmhlaWdodDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.height;
  }, ["self"]),
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLndpZHRoOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.width;
  }, ["self"]),
]]);
_declareMethodList_3(
  ["BinaryLargeObject", "HTMLImageElement"],
  "DocumentObjectModel",
  [[
    ["ImageBitmap"],
    ["self"],
    "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIGNyZWF0ZUltYWdlQml0bWFwKF9zZWxmKTs+Cgl9",
    sl.annotateFunction(function (_self) {
      /* Primitive */
      return createImageBitmap(_self);
    }, ["self"]),
  ]],
);
_declareType_6("ImageData", true, "DocumentObjectModel", ["@Object"], [], null);
_declareMethodList_3(["ImageData"], "DocumentObjectModel", [[
  ["colourSpace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbG9yU3BhY2U7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.colorSpace;
  }, ["self"]),
], [
  ["data"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmRhdGE7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.data;
  }, ["self"]),
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmhlaWdodDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.height;
  }, ["self"]),
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLndpZHRoOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.width;
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmN0cmxLZXk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.ctrlKey;
  }, ["self"]),
], [
  ["key"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmtleTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.key;
  }, ["self"]),
], [
  ["shiftKey"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnNoaWZ0S2V5Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.shiftKey;
  }, ["self"]),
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
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmdldE5hbWVkSXRlbShhU3RyaW5nKTs+Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return _self.getNamedItem(aString);
  }, ["self", "aString"]),
], [
  ["item"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuaXRlbShfYW5JbnRlZ2VyKTs+Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.item(_anInteger);
  }, ["self", "anInteger"]),
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxlbmd0aDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.length;
  }, ["self"]),
]]);
_declareType_6("NodeList", true, "DocumentObjectModel", ["@Object"], [], null);
_declareMethodList_3(["NodeList"], "DocumentObjectModel", [[
  ["at"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkvKiBPbmUtaW5kZXhlZCAqLwoJCXNlbGYuaXRlbShhbkludGVnZXIgLSAxKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _item_2(_self, _hyphenMinus_2(_anInteger, 1n));
  }, ["self", "anInteger"]),
], [
  ["item"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuaXRlbShfYW5JbnRlZ2VyKTs+Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.item(_anInteger);
  }, ["self", "anInteger"]),
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmxlbmd0aDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.length;
  }, ["self"]),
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
  "eyA6c2VsZiA6Y29udGV4dFR5cGUgOmNvbnRleHRBdHRyaWJ1dGVzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuZ2V0Q29udGV4dChfY29udGV4dFR5cGUsIF9jb250ZXh0QXR0cmlidXRlcyk7PgoJfQ==",
  sl.annotateFunction(function (_self, _contextType, _contextAttributes) {
    /* Primitive */
    return _self.getContext(_contextType, _contextAttributes);
  }, ["self", "contextType", "contextAttributes"]),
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
  "eyA6c2VsZiA6aGVpZ2h0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gbmV3IE9mZnNjcmVlbkNhbnZhcyhfc2VsZiwgX2hlaWdodCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _height) {
    /* Primitive */
    return new OffscreenCanvas(_self, _height);
  }, ["self", "height"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmFsdGl0dWRlQW5nbGU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.altitudeAngle;
  }, ["self"]),
], [
  ["azimuthAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmF6aW11dGhBbmdsZTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.azimuthAngle;
  }, ["self"]),
], [
  ["height"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmhlaWdodDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.height;
  }, ["self"]),
], [
  ["isPrimary"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlzUHJpbWFyeTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.isPrimary;
  }, ["self"]),
], [
  ["pointerId"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnBvaW50ZXJJZDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.pointerId;
  }, ["self"]),
], [
  ["pointerType"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnBvaW50ZXJUeXBlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.pointerType;
  }, ["self"]),
], [
  ["pressure"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnByZXNzdXJlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.pressure;
  }, ["self"]),
], [
  ["tangentialPressure"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRhbmdlbnRpYWxQcmVzc3VyZTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.tangentialPressure;
  }, ["self"]),
], [
  ["tiltX"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRpbHRYOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.tiltX;
  }, ["self"]),
], [
  ["tiltY"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRpbHRZOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.tiltY;
  }, ["self"]),
], [
  ["twist"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnR3aXN0Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.twist;
  }, ["self"]),
], [
  ["width"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLndpZHRoOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.width;
  }, ["self"]),
]]);
_declareType_6("Selection", true, "DocumentObjectModel", ["@Object"], [], null);
_declareMethodList_3(["Selection"], "DocumentObjectModel", [[
  ["anchorNode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmFuY2hvck5vZGU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.anchorNode;
  }, ["self"]),
], [
  ["anchorOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogT25lLWluZGV4ZWQgKi8KCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuYW5jaG9yT2Zmc2V0ICsgMTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.anchorOffset + 1;
  }, ["self"]),
], [
  ["collapse"],
  ["self", "node", "offset"],
  "eyA6c2VsZiA6bm9kZSA6b2Zmc2V0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuY29sbGFwc2UoX25vZGUsIF9vZmZzZXQpOz4KCX0=",
  sl.annotateFunction(function (_self, _node, _offset) {
    /* Primitive */
    return _self.collapse(_node, _offset);
  }, ["self", "node", "offset"]),
], [
  ["collapseToEnd"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbGxhcHNlVG9FbmQoKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.collapseToEnd();
  }, ["self"]),
], [
  ["collapseToStart"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNvbGxhcHNlVG9TdGFydCgpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.collapseToStart();
  }, ["self"]),
], [
  ["containsNode"],
  ["self", "node", "partialContainment"],
  "eyA6c2VsZiA6bm9kZSA6cGFydGlhbENvbnRhaW5tZW50IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gX3NlbGYuY29udGFpbnNOb2RlKF9ub2RlLCBfcGFydGlhbENvbnRhaW5tZW50KTs+Cgl9",
  sl.annotateFunction(function (_self, _node, _partialContainment) {
    /* Primitive */
    return _self.containsNode(_node, _partialContainment);
  }, ["self", "node", "partialContainment"]),
], [
  ["direction"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmRpcmVjdGlvbjs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.direction;
  }, ["self"]),
], [
  ["focusNode"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmZvY3VzTm9kZTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.focusNode;
  }, ["self"]),
], [
  ["focusOffset"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmZvY3VzT2Zmc2V0ICsgMTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.focusOffset + 1;
  }, ["self"]),
], [
  ["getRangeAt"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkvKiBPbmUtaW5kZXhlZCAqLwoJCTxwcmltaXRpdmU6IHJldHVybiBfc2VsZi5nZXRSYW5nZUF0KF9hbkludGVnZXIgLSAxKTs+Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Primitive */
    return _self.getRangeAt(_anInteger - 1);
  }, ["self", "anInteger"]),
], [
  ["isCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlID0gJ0NhcmV0JwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_type_1(_self), "Caret");
  }, ["self"]),
], [
  ["isRange"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlID0gJ1JhbmdlJwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_type_1(_self), "Range");
  }, ["self"]),
], [
  ["range"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucmFuZ2VDb3VudCA9IDEpLmlmIHsKCQkJc2VsZi5nZXRSYW5nZUF0KDEpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1NlbGVjdGlvbj4+cmFuZ2U6IG1vcmUgdGhhbiBvbmUgcmFuZ2UnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_rangeCount_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _getRangeAt_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Selection>>range: more than one range");
      }, []),
    );
  }, ["self"]),
], [
  ["rangeCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJhbmdlQ291bnQ7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.rangeCount;
  }, ["self"]),
], [
  ["removeAllRanges"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnJlbW92ZUFsbFJhbmdlcygpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.removeAllRanges();
  }, ["self"]),
], [
  ["toString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnRvU3RyaW5nKCk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.toString();
  }, ["self"]),
], [
  ["type"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLnR5cGU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.type;
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLndob2xlVGV4dDs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.wholeText;
  }, ["self"]),
]]);
_declareMethodList_3(["Window"], "DocumentObjectModel", [[
  ["document"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmRvY3VtZW50Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.document;
  }, ["self"]),
], [
  ["getComputedStyle"],
  ["self", "element"],
  "eyA6c2VsZiA6ZWxlbWVudCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmdldENvbXB1dGVkU3R5bGUoX2VsZW1lbnQpOz4KCX0=",
  sl.annotateFunction(function (_self, _element) {
    /* Primitive */
    return _self.getComputedStyle(_element);
  }, ["self", "element"]),
], [
  ["getSelection"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmdldFNlbGVjdGlvbigpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.getSelection();
  }, ["self"]),
], [
  ["innerHeight"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlubmVySGVpZ2h0Oz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.innerHeight;
  }, ["self"]),
], [
  ["innerWidth"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmlubmVyV2lkdGg7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.innerWidth;
  }, ["self"]),
]]);
_declareMethodList_3(["HTMLDocument", "Window"], "DocumentObjectModel", [[
  ["caretBoundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbGVtZW50QXRDYXJldC5nZXRCb3VuZGluZ0NsaWVudFJlY3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _getBoundingClientRect_1(_elementAtCaret_1(_self));
  }, ["self"]),
], [
  ["caretIsInTextAreaElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZWxlY3Rpb24ucmFuZ2UuaXNJblRleHRBcmVhRWxlbWVudAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isInTextAreaElement_1(_range_1(_selection_1(_self)));
  }, ["self"]),
], [
  ["caretIsInTextNode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZWxlY3Rpb24ucmFuZ2Uuc3RhcnRDb250YWluZXIuaXNUZXh0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isText_1(_startContainer_1(_range_1(_selection_1(_self))));
  }, ["self"]),
], [
  ["elementAtCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLnNlbGVjdGlvbi5yYW5nZS5zdGFydENvbnRhaW5lcjsKCQljLmlzVGV4dC5pZiB7CgkJCWMucGFyZW50RWxlbWVudAoJCX0gewoJCQljLmlzRWxlbWVudC5pZiB7CgkJCQljCgkJCX0gewoJCQkJc2VsZi5lcnJvcignZWxlbWVudEF0Q2FyZXQ6IG5vdCB0ZXh0IG9yIGVsZW1lbnQ/JykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _startContainer_1(_range_1(_selection_1(_self)));
    return _if_3(
      _isText_1(_c),
      sl.annotateFunction(function () {
        /* Statements */
        return _parentElement_1(_c);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isElement_1(_c),
          sl.annotateFunction(function () {
            /* Statements */
            return _c;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "elementAtCaret: not text or element?");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["insertStringAtCaret"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5zZWxlY3Rpb24ucmFuZ2UuaW5zZXJ0Tm9kZSgKCQkJc2VsZi5kb2N1bWVudC5jcmVhdGVUZXh0Tm9kZSgKCQkJCWFTdHJpbmcKCQkJKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _insertNode_2(
      _range_1(_selection_1(_self)),
      _createTextNode_2(_document_1(_self), _aString),
    );
  }, ["self", "aString"]),
], [
  ["paragraphAtCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJhbmdlID0gc2VsZi5zZWxlY3Rpb24ucmFuZ2U7CgkJcmFuZ2UuaXNJblRleHRBcmVhRWxlbWVudC5pZiB7CgkJCWxldCB0ZXh0QXJlYSA9IHJhbmdlLnN0YXJ0Q29udGFpbmVyLmNoaWxkTm9kZXNbcmFuZ2Uuc3RhcnRPZmZzZXRdOwoJCQl0ZXh0QXJlYS52YWx1ZS5wYXJhZ3JhcGhBdEluZGV4KHRleHRBcmVhLnNlbGVjdGlvblN0YXJ0KQoJCX0gewoJCQlyYW5nZS5zdGFydENvbnRhaW5lci5pc1RleHQuaWYgewoJCQkJbGV0IHRleHQgPSByYW5nZS5zdGFydENvbnRhaW5lci5ub2RlVmFsdWU7CgkJCQlsZXQgaW5kZXggPSByYW5nZS5zdGFydE9mZnNldDsKCQkJCSh0ZXh0LnNpemUgKyAxID0gaW5kZXgpLmlmVHJ1ZSB7CgkJCQkJaW5kZXggOj0gaW5kZXggLSAxCgkJCQl9OwoJCQkJdGV4dC5pbmNsdWRlc0luZGV4KGluZGV4KS5pZiB7CgkJCQkJdGV4dC5wYXJhZ3JhcGhBdEluZGV4KGluZGV4KQoJCQkJfSB7CgkJCQkJc2VsZi5lcnJvcigncGFyYWdyYXBoQXRDYXJldDogaW52YWxpZCBpbmRleCcpCgkJCQl9CgkJCX0gewoJCQkJc2VsZi51bmltcGxlbWVudGVkQ2FzZSgncGFyYWdyYXBoQXRDYXJldCcpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _range = _range_1(_selection_1(_self));
    return _if_3(
      _isInTextAreaElement_1(_range),
      sl.annotateFunction(function () {
        /* Statements */
        let _textArea = _at_2(
          _childNodes_1(_startContainer_1(_range)),
          _startOffset_1(_range),
        );
        return _paragraphAtIndex_2(
          _value_1(_textArea),
          _selectionStart_1(_textArea),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isText_1(_startContainer_1(_range)),
          sl.annotateFunction(function () {
            /* Statements */
            let _text = _nodeValue_1(_startContainer_1(_range));
            let _index = _startOffset_1(_range);
            _ifTrue_2(
              _equalsSign_2(_plusSign_2(_size_1(_text), 1n), _index),
              sl.annotateFunction(function () {
                /* Statements */
                return _index = _hyphenMinus_2(_index, 1n);
              }, []),
            );
            return _if_3(
              _includesIndex_2(_text, _index),
              sl.annotateFunction(function () {
                /* Statements */
                return _paragraphAtIndex_2(_text, _index);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_self, "paragraphAtCaret: invalid index");
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _unimplementedCase_2(_self, "paragraphAtCaret");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["selectedText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmdldFNlbGVjdGlvbigpLnRvU3RyaW5nKCk7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.getSelection().toString();
  }, ["self"]),
], [
  ["selectedTextOrParagraphAtCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRleHQgPSBzZWxmLnNlbGVjdGVkVGV4dDsKCQl0ZXh0LmlzRW1wdHkuaWYgewoJCQlzZWxmLnBhcmFncmFwaEF0Q2FyZXQKCQl9IHsKCQkJdGV4dAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _text = _selectedText_1(_self);
    return _if_3(
      _isEmpty_1(_text),
      sl.annotateFunction(function () {
        /* Statements */
        return _paragraphAtCaret_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _text;
      }, []),
    );
  }, ["self"]),
], [
  ["selectedTextOrWordAtCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRleHQgPSBzZWxmLnNlbGVjdGVkVGV4dDsKCQl0ZXh0LmlzRW1wdHkuaWYgewoJCQlzZWxmLndvcmRBdENhcmV0CgkJfSB7CgkJCXRleHQKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _text = _selectedText_1(_self);
    return _if_3(
      _isEmpty_1(_text),
      sl.annotateFunction(function () {
        /* Statements */
        return _wordAtCaret_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _text;
      }, []),
    );
  }, ["self"]),
], [
  ["selection"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmdldFNlbGVjdGlvbigpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.getSelection();
  }, ["self"]),
], [
  ["wordAtCaret"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNlbGVjdGlvbiA9IHNlbGYuc2VsZWN0aW9uOwoJCWxldCB0ZXh0ID0gc2VsZWN0aW9uLmZvY3VzTm9kZS50ZXh0Q29udGVudDsKCQlsZXQgaW5kZXggPSBzZWxlY3Rpb24uZm9jdXNPZmZzZXQ7CgkJdGV4dC53b3JkQXRJbmRleChpbmRleCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _selection = _selection_1(_self);
    let _text = _textContent_1(_focusNode_1(_selection));
    let _index = _focusOffset_1(_selection);
    return _wordAtIndex_2(_text, _index);
  }, ["self"]),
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
