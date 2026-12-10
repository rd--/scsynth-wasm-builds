_declareMethodList_3(["System"], "SubProcess", [[
  ["currentWorkingDirectory"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0LmN1cnJlbnRXb3JraW5nRGlyZWN0b3J5KCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return host.currentWorkingDirectory();
  }, ["unused"]),
], [
  ["currentWorkingDirectory"],
  ["unused", "aPath"],
  "eyA6dW51c2VkIDphUGF0aCB8CgkJPHByaW1pdGl2ZToKCQlob3N0LmNoYW5nZUN1cnJlbnRXb3JraW5nRGlyZWN0b3J5KF9hUGF0aCk7CgkJPgoJCWFQYXRoCgl9",
  sl.annotateFunction(function (_unused, _aPath) {
    /* Primitive */
    host.changeCurrentWorkingDirectory(_aPath);
    /* Statements */
    return _aPath;
  }, ["unused", "aPath"]),
], [
  ["environmentVariable"],
  ["unused", "name"],
  "eyA6dW51c2VkIDpuYW1lIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0LmVudmlyb25tZW50VmFyaWFibGVHZXQoX25hbWUpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused, _name) {
    /* Primitive */
    return host.environmentVariableGet(_name);
  }, ["unused", "name"]),
], [
  ["environmentVariable"],
  ["unused", "name", "aString"],
  "eyA6dW51c2VkIDpuYW1lIDphU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0LmVudmlyb25tZW50VmFyaWFibGVTZXQoX25hbWUsIF9hU3RyaW5nKTsKCQk+Cgl9",
  sl.annotateFunction(function (_unused, _name, _aString) {
    /* Primitive */
    return host.environmentVariableSet(_name, _aString);
  }, ["unused", "name", "aString"]),
], [
  ["environmentVariables"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0LmVudmlyb25tZW50VmFyaWFibGVzKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return host.environmentVariables();
  }, ["unused"]),
], [
  ["exit"],
  ["unused", "exitCode"],
  "eyA6dW51c2VkIDpleGl0Q29kZSB8CgkJPHByaW1pdGl2ZToKCQlob3N0LmV4aXQoc2wudG9GbG9hdChfZXhpdENvZGUpKTsKCQk+Cgl9",
  sl.annotateFunction(function (_unused, _exitCode) {
    /* Primitive */
    host.exit(sl.toFloat(_exitCode));
  }, ["unused", "exitCode"]),
], [
  ["hostName"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0Lmhvc3ROYW1lKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return host.hostName();
  }, ["unused"]),
], [
  ["instructionSetArchitecture"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0Lmluc3RydWN0aW9uU2V0QXJjaGl0ZWN0dXJlKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return host.instructionSetArchitecture();
  }, ["unused"]),
], [
  ["operatingSystem"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0Lm9wZXJhdGluZ1N5c3RlbSgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return host.operatingSystem();
  }, ["unused"]),
], [
  ["primitiveSystemCommand"],
  ["unused", "commandName", "arguments"],
  "eyA6dW51c2VkIDpjb21tYW5kTmFtZSA6YXJndW1lbnRzIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBob3N0LnN5c3RlbUNvbW1hbmQoX2NvbW1hbmROYW1lLCBfYXJndW1lbnRzKTsKCQk+Cgl9",
  sl.annotateFunction(function (_unused, _commandName, _arguments) {
    /* Primitive */
    return host.systemCommand(_commandName, _arguments);
  }, ["unused", "commandName", "arguments"]),
], [
  ["scriptArguments"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBEZW5vLmFyZ3M7CgkJPgoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Deno.args;
  }, ["unused"]),
], [
  ["systemCommand"],
  ["self", "commandName", "arguments"],
  "eyA6c2VsZiA6Y29tbWFuZE5hbWUgOmFyZ3VtZW50cyB8CgkJY29tbWFuZE5hbWUuaXNTdHJpbmcuaWZGYWxzZSB7CgkJCXNlbGYuZXJyb3IoJ3N5c3RlbUNvbW1hbmQ6IGludmFsaWQgY29tbWFuZCBuYW1lJywgW2NvbW1hbmROYW1lXSkKCQl9OwoJCWFyZ3VtZW50cy5pc0xpc3QuaWZGYWxzZSB7CgkJCXNlbGYuZXJyb3IoJ3N5c3RlbUNvbW1hbmQ6IGludmFsaWQgYXJndW1lbnRzJywgW2FyZ3VtZW50c10pCgkJfTsKCQlzZWxmLnByaW1pdGl2ZVN5c3RlbUNvbW1hbmQoY29tbWFuZE5hbWUsIGFyZ3VtZW50cykKCX0=",
  sl.annotateFunction(function (_self, _commandName, _arguments) {
    /* Statements */
    _ifFalse_2(
      _isString_1(_commandName),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "systemCommand: invalid command name", [
          _commandName,
        ]);
      }, []),
    );
    _ifFalse_2(
      _isList_1(_arguments),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "systemCommand: invalid arguments", [
          _arguments,
        ]);
      }, []),
    );
    return _primitiveSystemCommand_3(_self, _commandName, _arguments);
  }, ["self", "commandName", "arguments"]),
]]);
