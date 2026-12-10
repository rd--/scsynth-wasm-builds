_declareType_6(
  "AnnotatedGeometry",
  false,
  "AnnotatedGeometry",
  ["@Object", "@Geometry"],
  ["geometry", "annotation"],
  "@Geometry",
);
_declareMethodList_3(["AnnotatedGeometry"], "AnnotatedGeometry", [[
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyeS5ib3VuZGluZ0JveAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBox_1(_geometry_1(_self));
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyeS5lbWJlZGRpbmdEaW1lbnNpb24KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _embeddingDimension_1(_geometry_1(_self));
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IGEgPSBzZWxmLmFubm90YXRpb247CgkJbGV0IHRvQ29sb3VyID0geyA6eCB8CgkJCXguaXNOaWwuaWYgewoJCQkJJ25vbmUnCgkJCX0gewoJCQkJeC5yZ2JTdHJpbmcKCQkJfQoJCX07CgkJbGV0IHN0cm9rZSA9IGEuYXRJZlByZXNlbnRJZkFic2VudCgnc3Ryb2tlQ29sb3VyJykgeyA6eCB8CgkJCSdzdHJva2U9IiUiICcuZm9ybWF0KFt0b0NvbG91cih4KV0pCgkJfSB7CgkJCScnCgkJfTsKCQlsZXQgc3Ryb2tlV2lkdGggPSBhLmF0SWZQcmVzZW50SWZBYnNlbnQoJ3N0cm9rZVdpZHRoJykgeyA6eCB8CgkJCSdzdHJva2Utd2lkdGg9IiUiICcuZm9ybWF0KFt4LmlzTmlsLmlmIHsgMCB9IHsgeCB9XSkKCQl9IHsKCQkJJycKCQl9OwoJCWxldCBmaWxsID0gYS5hdElmUHJlc2VudElmQWJzZW50KCdmaWxsQ29sb3VyJykgeyA6eCB8CgkJCSdmaWxsPSIlIiAnLmZvcm1hdChbdG9Db2xvdXIoeCldKQoJCX0gewoJCQknJwoJCX07CgkJbGV0IGZyYWdtZW50VGV4dCA9IHNlbGYuZ2VvbWV0cnkuc3ZnRnJhZ21lbnRUZXh0KG9wdGlvbnMpOwoJCWZyYWdtZW50VGV4dC5pbmNsdWRlcygnXG4nKS5pZlRydWUgewoJCQlmcmFnbWVudFRleHQgOj0gJ1xuJyArKyBmcmFnbWVudFRleHQgKysgJ1xuJwoJCX07CgkJJzxnICUlJT4lPC9nPicuZm9ybWF0KAoJCQlbCgkJCQlzdHJva2UsCgkJCQlzdHJva2VXaWR0aCwKCQkJCWZpbGwsCgkJCQlmcmFnbWVudFRleHQKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _a = _annotation_1(_self);
    let _toColour_1 = sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _isNil_1(_x),
        sl.annotateFunction(function () {
          /* Statements */
          return "none";
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _rgbString_1(_x);
        }, []),
      );
    }, ["x"]);
    sl.splArityCheck(_toColour_1, 1, "Initializer: _toColour_1");
    let _stroke = _atIfPresentIfAbsent_4(
      _a,
      "strokeColour",
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _format_2('stroke="%" ', [_toColour_1(_x)]);
      }, ["x"]),
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
    );
    let _strokeWidth = _atIfPresentIfAbsent_4(
      _a,
      "strokeWidth",
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _format_2('stroke-width="%" ', [
          _if_3(
            _isNil_1(_x),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _x;
            }, []),
          ),
        ]);
      }, ["x"]),
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
    );
    let _fill = _atIfPresentIfAbsent_4(
      _a,
      "fillColour",
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _format_2('fill="%" ', [_toColour_1(_x)]);
      }, ["x"]),
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
    );
    let _fragmentText = _svgFragmentText_2(_geometry_1(_self), _options);
    _ifTrue_2(
      _includes_2(_fragmentText, "\n"),
      sl.annotateFunction(function () {
        /* Statements */
        return _fragmentText = _plusSignPlusSign_2(
          _plusSignPlusSign_2("\n", _fragmentText),
          "\n",
        );
      }, []),
    );
    return _format_2("<g %%%>%</g>", [
      _stroke,
      _strokeWidth,
      _fill,
      _fragmentText,
    ]);
  }, ["self", "options"]),
]]);
_declareMethodList_3(["@Geometry"], "AnnotatedGeometry", [[
  ["AnnotatedGeometry"],
  ["self", "annotation"],
  "eyA6c2VsZiA6YW5ub3RhdGlvbiB8CgkJdW5jaGVja2VkQW5ub3RhdGVkR2VvbWV0cnkoCgkJCXNlbGYsCgkJCWFubm90YXRpb24KCQkpCgl9",
  sl.annotateFunction(function (_self, _annotation) {
    /* Statements */
    return _uncheckedAnnotatedGeometry_2(_self, _annotation);
  }, ["self", "annotation"]),
]]);
