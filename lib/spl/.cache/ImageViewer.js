/*  Requires: SmallKansas  */

_declareType_6("ImageViewer", false, "ImageViewer", ["@Object", "@View"], [
  "title",
  "url",
  "outerElement",
], null);
_declareMethodList_3(["ImageViewer"], "ImageViewer", [[
  ["createElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGltZyA9ICdpbWcnLmNyZWF0ZUVsZW1lbnQ7CgkJaW1nLnNyYyA6PSBzZWxmLnVybDsKCQlzZWxmLm91dGVyRWxlbWVudCA6PSAnZGl2Jy5jcmVhdGVFbGVtZW50KAoJCQkoCgkJCQljbGFzczogJ2ltYWdlVmlld2VyUGFuZScKCQkJKQoJCSk7CgkJc2VsZi5vdXRlckVsZW1lbnQuYXBwZW5kQ2hpbGQoaW1nKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _img = _createElement_1("img");
    _srcMutateInPlace_2(_img, _url_1(_self));
    _outerElementMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "imageViewerPane"]])),
    );
    return _appendChild_2(_outerElement_1(_self), _img);
  }, ["self"]),
], [
  ["initializeInPlace"],
  ["self", "title", "url"],
  "eyA6c2VsZiA6dGl0bGUgOnVybCB8CgkJc2VsZi50aXRsZSA6PSB0aXRsZTsKCQlzZWxmLnVybCA6PSB1cmw7CgkJc2VsZi5jcmVhdGVFbGVtZW50czsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _title, _url) {
    /* Statements */
    _titleMutateInPlace_2(_self, _title);
    _urlMutateInPlace_2(_self, _url);
    _createElements_1(_self);
    return _self;
  }, ["self", "title", "url"]),
]]);
_declareMethodList_3(["String"], "ImageViewer", [[
  ["ImageViewer"],
  ["title", "url"],
  "eyA6dGl0bGUgOnVybCB8CgkJbmV3SW1hZ2VWaWV3ZXIoKS5pbml0aWFsaXplISh0aXRsZSwgdXJsKQoJfQ==",
  sl.annotateFunction(function (_title, _url) {
    /* Statements */
    return _initializeInPlace_3(_newImageViewer_0(), _title, _url);
  }, ["title", "url"]),
]]);
_declareMethodList_3(["SmallKansas"], "ImageViewer", [[
  ["ImageViewer"],
  ["self", "title", "url"],
  "eyA6c2VsZiA6dGl0bGUgOnVybCB8CgkJc2VsZi5hZGRGcmFtZSgKCQkJSW1hZ2VWaWV3ZXIodGl0bGUsIHVybCksCgkJCXNlbGYud2hlcmUKCQkpCgl9",
  sl.annotateFunction(function (_self, _title, _url) {
    /* Statements */
    return _addFrame_3(_self, _ImageViewer_2(_title, _url), _where_1(_self));
  }, ["self", "title", "url"]),
]]);
