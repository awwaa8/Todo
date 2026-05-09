// 현재 파일이 위치한 패키지 경로 선언
package com.example.demo.service;

// Todo 엔티티 클래스 가져오기
import com.example.demo.entity.Todo;

// TodoRepository 가져오기 (DB 접근용)
import com.example.demo.repository.TodoRepository;

// @RequiredArgsConstructor : final 필드의 생성자 자동 생성 (의존성 주입용)
import lombok.RequiredArgsConstructor;

// @Service : 이 클래스가 비즈니스 로직을 담당하는 서비스임을 선언
import org.springframework.stereotype.Service;

// List : 여러개의 Todo를 담는 컬렉션 타입
import java.util.List;

@Service
@RequiredArgsConstructor
public class TodoService {

    // TodoRepository 주입 (DB 접근 담당)
    // final : 한번 주입되면 변경 불가
    private final TodoRepository todoRepository;

    // 전체 Todo 목록 조회
    // findAll() : DB의 todos 테이블 전체 데이터 가져오기
    public List<Todo> getAllTodos() {
        return todoRepository.findAll();
    }

    // Todo 추가
    // save() : DB의 todos 테이블에 새로운 데이터 저장
    public Todo createTodo(Todo todo) {
        return todoRepository.save(todo);
    }

    // Todo 수정
    // findById() : id로 해당 Todo 찾기
    // orElseThrow() : 없으면 예외 발생
    public Todo updateTodo(Long id, Todo todoDetails) {
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));

        // 찾은 Todo의 제목과 완료여부 업데이트
        todo.setTitle(todoDetails.getTitle());
        todo.setCompleted(todoDetails.isCompleted());

        // 수정된 Todo 저장
        return todoRepository.save(todo);
    }

    // Todo 삭제
    // deleteById() : id로 해당 Todo 삭제
    public void deleteTodo(Long id) {
        todoRepository.deleteById(id);
    }


}