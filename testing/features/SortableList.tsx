import { DndContext, DragEndEvent, closestCenter } from '@dnd-kit/core';
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable';
import List from '@mui/material/List';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import SortableItem from '../components/SortableItem';
import { setDraggedItems } from './quizSlice';

interface ComponentProps {
  index: number;
  answers: string[];
}

function SortableList({ index, answers }: ComponentProps) {
  const dispatch = useDispatch();
  const storedItems = useSelector((state: RootState) => state.lists.lists[index]);
  const draggedItems = storedItems ?? answers;

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = draggedItems.indexOf(String(active.id));
    const newIndex = draggedItems.indexOf(String(over.id));

    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    const newList = arrayMove(draggedItems, oldIndex, newIndex);
    dispatch(setDraggedItems({ index, items: newList }));
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={draggedItems} strategy={verticalListSortingStrategy}>
        <List dense>
          {draggedItems.map((item) => (
            <SortableItem key={item} item={item} />
          ))}
        </List>
      </SortableContext>
    </DndContext>
  );
}

export default SortableList;
